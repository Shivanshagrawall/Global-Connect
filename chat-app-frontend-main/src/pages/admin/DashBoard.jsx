import React from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { Box, Button, Container, Paper, Skeleton, Stack, Typography } from '@mui/material'
import { AdminPanelSettings as AdminPanelSettingsIcon, Group as GroupIcon, Message as MessageIcon, Notifications as NotificationsIcon, Person as PersonIcon } from '@mui/icons-material'
import moment from 'moment'
import { CurevButton, SearchField } from '../../components/style/StyledComponents'
import { DoughnutChart, LineCharts } from '../../specific/Charts'
import { LayoutLoader } from '../../components/layout/Loaders'
import { useDashBoardDataQuery } from '../../redux/api/api.js'
import { useErrors } from '../../hooks/Hook.jsx'

const DashBoard = () => {

 // Here I can use RTK Query to fetch data from the server
   const { isLoading ,data, error} = useDashBoardDataQuery("");
  // console.log(data);


  useErrors([
     { 
          isError: error,
          error: error,
     }
  ]);

  const AppBar = (
            
            <Paper elevatinon={3}  sx={{padding:"2rem", margin:"4rem 0", borderRadius:"1rem", bgcolor:"#3b82f6"}}>
                  <Stack direction={"column"} alignItems={"center"} spacing={"1rem"} >
                      <Stack direction={"row"} spacing={"0.2rem"}>
                           <AdminPanelSettingsIcon sx={{fontSize:"3rem"}} />

                           <SearchField placeholder='Search...' />

                           <CurevButton>Search</CurevButton>
                       </Stack> 

                       <Box flexGrow={1} />

                       <Typography display={{xs:"none", lg:"block"}} color={"#111827"} textAlign={"center"} >{moment().format(" dddd, D MMMM YYYY")}</Typography>

                       <NotificationsIcon  />
                  </Stack>
            </Paper>
  )




  const Widgets = (
                    <Stack direction={{ xs: "column", sm:"row", }} spacing={"2rem"} justifyContent={"space-between"} alignItems={"center"} margin={"2rem 0"} >
                           <Widget titel={"Users"} value={data?.message?.usersCount || 0} Icon={<PersonIcon />} />
                           <Widget titel={"Chats"} value={data?.message?.totalChatsCount || 0} Icon={<GroupIcon />} />
                           <Widget titel={"Messages"} value={data?.message?.messagesCount || 0} Icon={<MessageIcon />} />
                    </Stack>
  )


  return (
              <AdminLayout>
                  {
                    isLoading ? (<Skeleton height={"100vh"} />) : (
                      <Container component={"main"} >
                         {AppBar }


                         <Stack direction={{ xs:"column", lg:"row"}} flexWrap={"wrap"} justifyContent={"center"} alignItems={{xs:"center", lg:"stretch"}} sx={{gap:"2rem"}} >
                           <Paper elevation={3} sx={{padding:"2rem 3.5rem", borderRadius:"1rem", width:{xs:"100%", sm:"60%"},  maxWidth:"45rem", bgcolor:"#3b82f6", }} >
                              
                                  <Typography margin={"2rem 0"} variant='h4' >Last Messages</Typography>

                                  <LineCharts value={ data?.message?.messagesChart || [] } />
                              
                           </Paper>
                           <Paper elevation={3} sx={{padding:"1rem", borderRadius:"1rem", display:"flex", justifyContent: "center",  alignItems:"center",  maxWidth: "25rem", width:{xs:"100%", sm:"40%"}, position: "relative", bgcolor:"#3b82f6",   }} >
                             
                                  <DoughnutChart labels={["Single Chats", "Group Chats"]} value={[ (data?.message?.totalChatsCount - data?.message?.groupsCount)|| 0 , (data?.message?.groupsCount) || 0 ]} />

                                  <Stack position={"absolute"} direction={"row"} justifyContent={"center"} alignItems={"center"} spacing={"0.5rem"} width={"100%"} height={"100%"} >
                                       <GroupIcon />
                                       <Typography>Vs</Typography>
                                       <PersonIcon />
                                  </Stack>

                             </Paper>
                           
                             
                         </Stack>


                         {Widgets}
                     </Container>
                    )
                  }
              </AdminLayout>
  )
}





const Widget = ({titel, value, Icon }) => (

                        <Paper elevation={3} sx={{ padding:"2rem", margin:"2rem 0", borderRadius:"1rem", width:"18rem", bgcolor:"#3b82f6" }} >
                               <Stack alignItems={"center"}  spacing={"1rem"}  >

                                       <Typography sx={{ color:"black", borderRadius:"50%", border:"5px solid black", width:"5rem", height:"5rem", display:"flex", justifyContent: "center", alignItems: "center", }} >{value}</Typography>

                                       <Stack direction={"row"} spacing={"0.5rem"} alignItems={"center"} >
                                            {Icon}
                                            <Typography>{titel}</Typography>
                                       </Stack>
                               </Stack>
                        </Paper>

)

export default DashBoard