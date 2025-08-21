import React, { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { dashBoardData } from '../../constants/sampleData'
import { fileFormate, transFormImage } from '../../lib/features'
import moment from 'moment'
import { Avatar, Box, Skeleton, Stack, Typography } from '@mui/material'
import { useAdminPageMessageDataQuery } from '../../redux/api/api'
import { useErrors } from '../../hooks/Hook'





const columns = [
  {
    field:"id",
    headerName: "ID",
    headerClassName: "table-header",
    width: 200,
  },
  /*
  {
    field:"attachments",
    headerName: "Attachments",
    headerClassName: "table-header",
    width: 200,
    renderCell: (params) => {
      const {attachments} = params.row;

      return attachments?.length > 0 ?  attachments.map((i)=> {
        const url = i.url;
        const file = fileFormate(url);

        return (
          <Box key={i._id}><a href={url}></a></Box>
        )
      })
    }
  },  */
  {
    field:"content",
    headerName: "Content",
    headerClassName: "table-header",
    width: 400,
  },
  {
    field:"sender",
    headerName: "Send By",
    headerClassName: "table-header",
    width: 250,
    renderCell: (params)=>{
      

     console.log(params.row.sender.name);

     return (
        <Stack direction={"row"} gap={2} alignItems="center">
            <Avatar alt={params.row.sender.name}  src={params.row.sender.avatar} />
            <Typography>{params.row.sender.name}</Typography>
        </Stack>
      )
   },
  },
  {
    field:"chat",
    headerName: "Chat",
    headerClassName: "table-header",
    width: 220,
  },
  {
    field:"groupChat",
    headerName: "Group Chat",
    headerClassName: "table-header",
    width: 150,
  },
  {
    field:"createdAt",
    headerName: "Time",
    headerClassName: "table-header",
    width: 200,
  },
  
]






const MessageManagement = () => {

  const [rows, setRows] = useState([])

  const { isLoading, data, error } = useAdminPageMessageDataQuery("");
  console.log(data);



  useErrors([
    { 
         isError: error,
         error: error,
    }
  ]);

  
  useEffect(()=>{
    if(data){
      setRows(data?.message?.map((message)=>(
        {
          ...message,
          id: message._id,
          sender: {
             name: message.sender.name,
             avatar: transFormImage(message.sender.avatar, 50),
          },
          createdAt: moment(message.createdAt).format("MMM Do YYYY, h:mm:ss a"),
        }
      )))
    }
  },[data])

  return (
            <AdminLayout>
                { isLoading ? (<Skeleton height={"100vh"} />) : ( <Table heading={"All Messages"} columns={columns} rows={rows} />)}
            </AdminLayout>
  )
}

export default MessageManagement