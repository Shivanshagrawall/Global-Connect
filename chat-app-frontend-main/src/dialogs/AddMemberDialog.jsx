import { Button, Dialog, DialogTitle, Skeleton, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'
import { sampleUser } from '../constants/sampleData'
import UserItem from '../components/shared/UserItem'
import { useAsyncMutation, useErrors } from '../hooks/Hook'
import { useAddGroupMembersMutation, useAvailableFriendsQuery } from '../redux/api/api'
import { useDispatch, useSelector } from 'react-redux'
import { setIsAddMember } from '../redux/reducers/misc'

const AddMemberDialog = ({ chatId }) => {
  
  const dispatch = useDispatch();  

  const {isAddMember} = useSelector((state)=> state.misc)
  const [addMembers,  isLoadingAddMembers] = useAsyncMutation(useAddGroupMembersMutation)

  
  const {isLoading, data, isError, error} = useAvailableFriendsQuery(chatId)


  const [selectedMembers, setSelectedMembers] = useState([])

  
  
  const selectMemberHandler = (id) => {
      
     // setMembers(prev=> prev.map(user=> user._id===id ? {...user, isAdded:!user.isAdded} : user ))
  
      setSelectedMembers((prev)=> prev.includes(id)
                                          ? prev.filter((curentElement) => curentElement !== id )
                                          : [...prev, id]);
     
  } 
    


  const closeHandler = () => {

     dispatch(setIsAddMember(false));

  }

  const addMemberSubmitHandler = () => {
      addMembers("Adding Members Successfully!",{members:selectedMembers,  chatId});
      closeHandler();
  }


  useErrors([{isError, error}]);

  return (
           <Dialog open={isAddMember} onClose={closeHandler} >
                <Stack p={{sm:"2rem", xs:"0.5rem"}} width={{sm:"25rem", xs:"16rem"}} spacing={"2rem"}  bgcolor={"#3B3E50"} color={"#38BDF8"} >
                    <DialogTitle textAlign={"center"} >Add Member</DialogTitle>
                    <Stack spacing={"1rem"}>
                         {
                           isLoading ? <Skeleton /> :  data?.friends?.length > 0 ?  data?.friends?.map((user)=>(
                                <UserItem key={user._id} user={user} handler={selectMemberHandler}  isAdded={selectedMembers.includes(user._id)}  />
                            )) : (
                                <Typography textAlign={"center"}>No Friends</Typography>
                            )
                         }
                    </Stack>
                    <Stack spacing={"1rem"} direction={{sm:"row", xs:"column"}}  justifyContent={"space-evenly"}  >
                          <Button onClick={closeHandler} variant={"contained"} color="error" >Cancel</Button>
                          <Button onClick={addMemberSubmitHandler} variant="contained"  disabled={isLoadingAddMembers} >Submit Changes</Button>
                    </Stack>
                </Stack>
           </Dialog> 
  )
}

export default AddMemberDialog