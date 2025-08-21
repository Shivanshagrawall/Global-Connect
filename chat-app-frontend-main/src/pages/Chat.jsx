import React, { useCallback, useEffect, useRef, useState } from 'react'
import AppLayout from '../components/layout/AppLayout';
import { IconButton, Skeleton, Stack } from '@mui/material';
import { AttachFile as AttachFileIcon, Send as SendIcon } from '@mui/icons-material';
import { InputBox } from '../components/style/StyledComponents';
import FileMenu from '../dialogs/FileMenu';
import { sampleMessage } from '../constants/sampleData';
import MessageComponent from '../components/shared/MessageComponent';
import { getSocket } from '../socket';
import { ALERT, CHAT_JOINED, CHAT_LEAVED, NEW_MESSAGE, START_TYPING, STOP_TYPING } from '../constants/events.js';
import { useChatDetailsQuery, useGetMessagesQuery } from '../redux/api/api';
import { useErrors, useSocketEvents } from '../hooks/Hook';
import { useInfiniteScrollTop } from '6pp'
import { useDispatch } from 'react-redux';
import { setIsFileMenu } from '../redux/reducers/misc';
import { removeNewMessagesAlert } from '../redux/reducers/chat';
import { TypingIndicator} from '../components/layout/Loaders.jsx';
import { useNavigate } from 'react-router-dom';







const Chat = ({chatId, user}) => {

  const containerRef = useRef(null);
  const bottomRef = useRef(null);


  const socket = getSocket();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [page, setPage] = useState(1);
  const [fileMenuAnchor, setFileMenuAnchor] = useState(null);
                                                                                     // console.log(messages);
  
  const [IamTyping, setIamTyping] = useState(false);
  const [userTyping, setUserTyping] = useState(false);
  const typingTimeout = useRef(null);
  //console.log(userTyping);

  
  const chatDetails = useChatDetailsQuery({chatId, skip: !chatId });
                                                                                      // console.log(chatDetails?.data?.chat)
  
  const oldMessagesChunk = useGetMessagesQuery({chatId, page})
                                                                                      //console.log("oldMessagesChunk", oldMessagesChunk.data);


  const {data:oldMessages, setData:setOldMessages} = useInfiniteScrollTop(
    containerRef,
    oldMessagesChunk.data?.totalPages,
    page,
    setPage,
    oldMessagesChunk.data?.message,
  );

                                                                                     //console.log("OldMessage", oldMessages);

  const errors = [
    {isError: chatDetails.isError, error: chatDetails.error },
    {isError: oldMessagesChunk.isError, error: oldMessagesChunk.error },
  ]   
  
  
  const members = chatDetails?.data?.chat?.members;

                                                                                      // console.log(members);


                          
  const messageOnChange = (e) => {

      setMessage(e.target.value);

      if(!IamTyping){
        socket.emit(START_TYPING, {members, chatId} );
        setIamTyping(true);
      }
      
      if(typingTimeout.current) clearTimeout(typingTimeout.current);

      typingTimeout.current = setTimeout(()=>{
         socket.emit(STOP_TYPING, {members, chatId} );
         setIamTyping(false);
      },[2000]);
      
  }

  const handleFileOpen = (e) => {
  
       dispatch(setIsFileMenu(true));
       setFileMenuAnchor(e.currentTarget);

  }   
  
  


  const submitHandler = (e) => {
    e.preventDefault();

    if(!message.trim()) return;

    //Emiting message to server 
    socket.emit(NEW_MESSAGE, {chatId, members, message});
    
    setMessage("");
  }

  
  useEffect(()=>{

      socket.emit(CHAT_JOINED, {userId:user._id, members});
      
      dispatch(removeNewMessagesAlert(chatId))

      return () => {
        setMessages([]);
        setMessage("");
        setOldMessages([]);
        setPage(1);
        socket.emit(CHAT_LEAVED, {userId:user._id, members});
      }

  },[chatId])


  useEffect(()=>{
      if(bottomRef.current) bottomRef.current.scrollIntoView({ behavior: "smooth" });
  },[messages])

  
  useEffect(()=>{
    if(chatDetails.isError) return navigate('/');
  },[chatDetails.isError]);










   const newMessageHandler = useCallback((data) => {     // recreate na ho bar-2 so useCallback function    
                                                         // console.log(data);
          if(data.chatId != chatId) return;
          setMessages((prev) => [...prev, data.message]);

   },[chatId])

   
   // recreate na ho bar-2 so useCallback function    
   // console.log(data);
   const startTypingListener = useCallback((data) => {     
                                             
          if(data.chatId != chatId) return;
                                                             //  console.log("StartTyping:::::::-", data);
          setUserTyping(true);

   },[chatId])


   const stopTypingListener = useCallback((data) => {     
                                             
          if(data.chatId != chatId) return;
                                                             //  console.log("StopTyping:::::::-", data);
          setUserTyping(false);

   },[chatId])


   const alertListener = useCallback((data) => {     
                       
            if(data.chatId !== chatId) return;
            const messageForAlert = {
                     content: data.message,
                     _id: uuid(),
                     sender:{
                         _id: `${Math.random()*100000+555555}`,
                         name: "Admin",
                     },
                     chat: chatId,
                     createdAt: new Date().toISOString(),
            };

            setMessages((prev)=> [...prev, messageForAlert]);

   },[chatId])

   // NEW_MESSAGE is a dynamic variable so, use []
   const eventHandler = {
        [ALERT]:alertListener,
        [NEW_MESSAGE]: newMessageHandler,      
        [START_TYPING]: startTypingListener,
        [STOP_TYPING]: stopTypingListener,
   }; 
         
   useSocketEvents(socket, eventHandler);


   useErrors(errors);

   










   const allMessages = [...oldMessages, ...messages]



  return chatDetails.isLoading ? (<Skeleton />) :
  (
      <>
           <Stack ref={containerRef} boxSizing={"border-box"} padding={"1rem"} spacing={"1rem"} height={"90%"} sx={{overflowX: "hidden", overflowY: "auto",}} >
                   {/* Message Render */}
                   {
                     allMessages.map((message)=>(
                       <MessageComponent key={message._id} message={message} user={user} />
                     ))
                   }

                   { userTyping && <TypingIndicator />}

                   <div ref={bottomRef} />
           </Stack>
           <form style={{height: "10%"}} onSubmit={submitHandler}   >
               <Stack direction={"row"} height={"100%"} padding={"1rem"} alignItems={"center"} position={"relative"} >

                  <IconButton onClick={handleFileOpen}  sx={{position: "absolute", left: "1.5rem", rotate: "30deg", }} >
                       <AttachFileIcon sx={{ color: "#00FFFF", fontSize: 30 }} />
                  </IconButton>

                  <InputBox value={message} onChange={messageOnChange}  variant="outlined" placeholder="Type a message..." fullWidth  /> 

                  <IconButton type="submit" sx={{backgroundColor:"#2563EB", color: "white", marginLeft: "1rem", padding: "0.5rem", "&:hover":{bgcolor: "#1E4BB8"}}}>
                        <SendIcon />
                  </IconButton> 
               </Stack>
           </form>
           <FileMenu anchorE1={fileMenuAnchor} chatId={chatId} />
      </>
  )
}

export default AppLayout()(Chat);