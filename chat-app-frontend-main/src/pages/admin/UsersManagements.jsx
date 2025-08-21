import React, { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Table from '../../components/shared/Table'
import { Avatar, Skeleton } from '@mui/material'
import { dashBoardData } from '../../constants/sampleData'
import { transFormImage } from '../../lib/features'
import { useAdminPageUserDataQuery } from '../../redux/api/api'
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
      renderCell: (params)=> (<Avatar alt={params.row.name}  src={params.row.avatar} />)
    },
    {
      field:"name",
      headerName: "Name",
      headerClassName: "table-header",
      width: 200,
    },
    {
      field:"username",
      headerName: "UserName",
      headerClassName: "table-header",
      width: 200,
    },
    {
      field:"friends",
      headerName: "Friends",
      headerClassName: "table-header",
      width: 150,
    },
    {
      field:"groups",
      headerName: "Groups",
      headerClassName: "table-header",
      width: 200,
    }
]

const UsersManagements = () => {

  const [rows, setRows] = useState([]);
  
  
  
  
  const { isLoading ,data, error } = useAdminPageUserDataQuery("");
 // console.log(data);
       
  useErrors([
       { 
            isError: error,
            error: error,
       }
  ]);
  


  useEffect(()=>{

    if(data){
      setRows(data?.users?.map(user=> ({...user, id:user._id, avatar:transFormImage(user.avatar, 50)})));
    }

  },[data])


  return (
           <AdminLayout>
             {isLoading? (<Skeleton height={"100vh"} />) : (<Table heading={"All Users"} columns={columns}  rows={rows} />)}
           </AdminLayout>
  )
}

export default UsersManagements