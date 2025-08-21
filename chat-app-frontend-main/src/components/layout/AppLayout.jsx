import { Drawer, Grid, Skeleton } from '@mui/material'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { backgroundOfMessageSection } from '../../assets/assets.js'
import { NEW_MESSAGE_ALERT, NEW_REQUEST, ONLINE_USERS, REFETCH_CHATS } from '../../constants/events.js'
import DeleteChatMenu from '../../dialogs/DeleteChatMenu.jsx'
import { useErrors, useSocketEvents } from '../../hooks/Hook.jsx'
import { getOrSaveFromLocalStorage } from '../../lib/features.js'
import { useMyChatsQuery } from '../../redux/api/api.js'
import { incrementNotification, setNewMessagesAlert } from '../../redux/reducers/chat.js'
import { setIsDeleteMenu, setIsMobile, setSelectedDeleteChat } from '../../redux/reducers/misc.js'
import { getSocket } from '../../socket.jsx'
import ChatList from '../../specific/ChatList'
import Profile from '../../specific/Profile'
import Title from '../shared/Title'
import Header from './Header'




const AppLayout = () => (WrappedComponent) => {
 
    return (props) => {
        
        const params = useParams();
        const dispatch = useDispatch();
        const navigate = useNavigate();

        const chatId = params.chatId;
        const deleteMenuAnchor = useRef(null);


        const [onlineUser, setOnlineUser] = useState([]);


        
        const socket = getSocket();



        const { isMobile } = useSelector((state) => state.misc);
        const { user } = useSelector((state) => state.auth);  
        const { newMessagesAlert } = useSelector((state) => state.chat);
                                                                                             // console.log("newMessagesAlert:-",newMessagesAlert);
        

        const { isLoading, data, isError, error, refetch } = useMyChatsQuery("")    // It is provided default:- isLoading, data, isError, refetch etc

        useErrors([{ isError, error, }]);

        useEffect(()=> {

             getOrSaveFromLocalStorage({key:NEW_MESSAGE_ALERT, value:newMessagesAlert})
             
        },[newMessagesAlert]);

       
      useEffect(()=>{
           refetch();
      },[chatId]);

        
        //console.log(data);

        const handleDeleteChat = (e, chatId, groupChat) => {
              dispatch(setIsDeleteMenu(true));
              dispatch(setSelectedDeleteChat({ chatId, groupChat }));
              deleteMenuAnchor.current = e.currentTarget;
             // console.log("Delete Chat", _id,  groupChat);     
        }



        const handleMobileClose = () => dispatch(setIsMobile(false));


        const newMessageAlertHandler = useCallback((data)=> {
              
              if(data.chatId === chatId) return;
              dispatch(setNewMessagesAlert(data));
                                                                                                  // const sds = data.chatId;
                                                                                                  // console.log("New Message Alert:", sds);
        },[chatId]);



        const newRequestHandler = useCallback(() => {
              dispatch(incrementNotification())
        }, [dispatch])


        const refetchListener = useCallback(() => {
             refetch();
             navigate('/');
        }, [refetch, navigate]);

       
        
        const onlineUserListener = useCallback((data) => {

            console.log(data);
            setOnlineUser(data);

        }, [])




        const eventHandler = {
            [NEW_MESSAGE_ALERT]: newMessageAlertHandler,  // NEW_MESSAGE is a dynamic variable so, use []
            [NEW_REQUEST]: newRequestHandler,
            [REFETCH_CHATS]: refetchListener,
            [ONLINE_USERS]: onlineUserListener,
        }; 

        useSocketEvents(socket, eventHandler);
     

        return(
            <>
                 <Title />
                 <Header />

                 <DeleteChatMenu dispatch={dispatch} deleteMenuAnchor={deleteMenuAnchor}  />

                 {
                    isLoading ? (<Skeleton />) : (
                          <Drawer open={isMobile} onClose={handleMobileClose}  >
                                <ChatList  w="80vw"   chats={ data?.chats } chatId={chatId}  handleDeleteChat={handleDeleteChat} newMessagesAlert={newMessagesAlert} onlineUsers={onlineUser} />
                          </Drawer>
                    )
                 }

                 <Grid container height={"calc(100vh - 4rem)"} >
                     <Grid item sm={4} md={3} sx={{display: {xs: "none", sm: "block" }, bgcolor:"#9CA3AF" }} height={"100%"} >

                        {
                            isLoading ? ( <Skeleton /> ) : ( <ChatList chats={ data?.chats } chatId={chatId}  handleDeleteChat={handleDeleteChat}  newMessagesAlert={newMessagesAlert} onlineUsers={onlineUser}  /> ) 
                        }

                     </Grid>

                     <Grid item xs={12} sm={8} md={5} lg={6} height={"100%"} sx={{backgroundImage:`url(${backgroundOfMessageSection})`}} > <WrappedComponent {...props}  socket={socket}  chatId={chatId}  user={user}  /> </Grid>

                     <Grid item  md={4}  lg={3} sx={{display: {xs: "none", md: "block" },  padding:"2rem", bgcolor:"rgba(30, 30, 47, 0.8)"   }} height={"100%"}>
                        <Profile user={user} />
                     </Grid>
                 </Grid>               
             </>
        )         
    }
}

export default AppLayout