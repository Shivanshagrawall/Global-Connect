import { Stack } from '@mui/material'
import React from 'react'
import ChatItem from '../components/shared/ChatItem'


const ChatList = (
    {w="100%", chats=[], chatId, onlineUsers=[], newMessagesAlert=[{chatId:"", count:0,}], handleDeleteChat, }
) => {
   //console.log("ChatList onlineUsers:::-----", onlineUsers)
  return( 
           <Stack width={w} direction={"column"} overflow={"auto"} height={"100%"} >
                    {chats?.map((data, index)=>{

                         const {avatar, _id, name, groupChat, members } = data;

                         const newMessageAlert = newMessagesAlert.find(({chatId})=> chatId === _id);
                         
                         //console.log("data", data);
                        // console.log("_id", _id);
                         const  isOnline = members?.some((member)=> onlineUsers.includes(member));
                          
                         //console.log("isOnline", isOnline)
                         return <ChatItem key={index} index={index}  newMessageAlert={newMessageAlert}  isOnline={isOnline}  avatar={avatar} name={name} _id={_id} groupChat={groupChat} sameSender={chatId === _id} handleDeleteChat={handleDeleteChat} />

                    })}
           </Stack>
  )
}

export default ChatList