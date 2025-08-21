import { Avatar, Button, Dialog, DialogTitle, ListItem, Skeleton, Stack, Typography } from '@mui/material'
import React, { memo } from 'react'
import { sampleNotification } from '../constants/sampleData'
import { useAcceptFriendRequestMutation, useGetNotificationsQuery } from '../redux/api/api'
import { useAsyncMutation, useErrors } from '../hooks/Hook'
import { useDispatch, useSelector } from 'react-redux'
import { setIsNotification } from '../redux/reducers/misc'
import toast from 'react-hot-toast'


const Notifications = () => {


  const {isNotification} = useSelector((state)=> state.misc);
  const dispatch = useDispatch();


  const {isLoading, data, error, isError} = useGetNotificationsQuery()


  const [acceptFriendRequest] = useAsyncMutation(useAcceptFriendRequestMutation);


  const friendRequestHandler = async({_id, accept}) => {
        

       dispatch(setIsNotification(false));

       await acceptFriendRequest("Accepting...",{requestID: _id, accept});

  }


  const onCloseHandler = () => dispatch(setIsNotification(false));


  useErrors([{error, isError}])


  return (
              <Dialog open={isNotification} onClose={onCloseHandler}>
                  <Stack bgcolor={"#3B3E50"} color={"#38BDF8"} >
                      <DialogTitle p={{ xs:"1rem", sm:"2rem" }} maxWidth={"25rem"}  variant={{sm:'h4' }}  >Notifications</DialogTitle>
                       
                       {
                          isLoading ? (<Skeleton />) : 
                        <>
                          {
                              data?.allRequests?.length > 0 ?
                             (  
                                  data?.allRequests?.map(({sender, _id})=> <NotificationItem key={_id} sender={sender}  _id={_id} handler={friendRequestHandler} />) 
                             )
                             : 
                             (<Typography textAlign="center" >No notifications</Typography>)
                          }
                        </>
                      }

                  </Stack>
              </Dialog>
  )
}


const NotificationItem = memo(({ sender, _id, handler}) => {    // memo use when props change than render NotificationItem in Notification page


  const {name, avatar} = sender;

  return (
    <ListItem>
        <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} width={"100%"} >
            <Avatar src={`${avatar}`} />
             
            <Typography variant='body1' sx={{flexGrow: 1, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient:"vertical", overflow:"hidden", textOverflow: "ellipsis", width:"100%" }} >{`${name} sent you a friend request.`}</Typography>

            <Stack direction={{xs:"column", sm:"row"}} gap>
         
               <Button onClick={()=>handler({_id, accept: true})} variant='contained' size="large" >Accept</Button>
               <Button onClick={()=>handler({_id, accept: false})} variant='contained' color="error" size="large">Reject</Button>
                                    
            </Stack>
        </Stack>
    </ListItem>
  )
})

export default Notifications