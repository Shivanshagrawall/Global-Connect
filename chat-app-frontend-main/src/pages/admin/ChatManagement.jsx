import React, { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { Avatar, Skeleton, Stack } from '@mui/material'
import { dashBoardData } from '../../constants/sampleData'
import { transFormImage } from '../../lib/features'
import AvatarCard from '../../components/shared/AvatarCard'
import { useAdminPageChatDataQuery } from '../../redux/api/api'
import { useErrors } from '../../hooks/Hook'



const columns = [
    {
      field:"id",
      headerName: "ID",
      headerClassName: "table-header",
      width: 200,
    },
    {
      field:"avatar",
      headerName: "Avatar",
      headerClassName: "table-header",
      width: 150,
      renderCell: ((params)=>(<AvatarCard avatar={params.row.avatar} />))
    },
    {
      field:"name",
      headerName: "Name",
      headerClassName: "table-header",
      width: 300,
    },
    {
      field:"groupChat",
      headerName: "Group",
      headerClassName: "table-header",
      width: 130,
    },
    {
      field:"totalMembers",
      headerName: "Total Members",
      headerClassName: "table-header",
      width: 200,
    },
    {
      field:"members",
      headerName: "Members",
      headerClassName: "table-header",
      width: 400,
      renderCell: (params) => (<AvatarCard max={500} avatar={params.row.members}  />)
    },
    {
      field:"totalMessages",
      headerName: "Total Messages",
      headerClassName: "table-header",
      width: 200,
    },
    {
      field:"creator",
      headerName: "Created By",
      headerClassName: "table-header",
      width: 250,
      renderCell: (params)=>(
        <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} >
            <Avatar alt={params.row.creator.name} src={params.row.creator.avatar} />
           <span> {params.row.creator.name}</span>
        </Stack>
      )
    },
]


const ChatManagement = () => {

  const [rows, setRows] = useState([]);




 const { isLoading, data, error } = useAdminPageChatDataQuery("")
 //console.log(data);

  useErrors([
    { 
         isError: error,
         error: error,
    }
  ]);

  useEffect(()=>{

       if(data){ 

         setRows(data?.transformedChat?.map((chat)=>({
            ...chat,
            id: chat._id,
            avatar: chat.avatar.map((i)=> transFormImage(i, 50)),
            members: chat.members.map((i)=> transFormImage(i.avatar, 50)),
            creator: {
              name: chat.creator.name,
              avatar: transFormImage(chat.creator.avatar, 50),
            }
         })))

       }
  },[data])


  return (
           <AdminLayout>
             {
               isLoading ? (<Skeleton height={"100vh"} />) : (
                  <Table heading={"All Chats"} columns={columns}  rows={rows} />
               )
             }
           </AdminLayout>
  )
}




export default ChatManagement