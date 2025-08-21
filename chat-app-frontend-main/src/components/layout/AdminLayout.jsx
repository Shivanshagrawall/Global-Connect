import { Close as CloseIcon, Dashboard as DashboardIcon, ExitToApp as ExitToAppIcon, Groups as GroupsIcon, ManageAccounts as ManageAccountsIcon, Menu as MenuIcon, Message as MessageIcon } from '@mui/icons-material'
import { Box, Drawer, Grid, IconButton, Stack, styled, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, Link as LinkComponent, Navigate } from 'react-router-dom'
import { adminLogout } from '../../redux/thunks/admin';



const Link = styled(LinkComponent)`     
      text-decoration: none;
      border-radius: 2rem;
      padding: 1rem 2rem;
      color: #FFFFFF;
      &:hover {
        color:#0124d4 ;
      }
`;

const adminTabs = [
    {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: <DashboardIcon />
    },
    {
        name: "Users",
        path: "/admin/user-management",
        icon: <ManageAccountsIcon />
    },
    {
        name: "Chats",
        path: "/admin/group-management",
        icon: <GroupsIcon />
    },
    {
        name: "Messages",
        path: "/admin/message-management",
        icon: <MessageIcon />
    }
]




const Sidebar = ({w="100%"}) => {

    const location = useLocation();

    const dispatch = useDispatch();


    const logoutHandler = () => {
       //  console.log("Logout")
         dispatch(adminLogout());
    }


    return (<Stack width={w} direction={"column"} p={{sm:"3rem", xs:"0.15rem"}} paddingTop={{xs:"2rem"}} spacing={"3rem"} sx={{bgcolor:"#1B1D2B",color:"#FFFFFF", height:"100%"}} >

            <Typography variant='h5' textTransform={"uppercase"}>Admin</Typography>
            <Stack spacing={"1rem"} >
                 {
                    adminTabs.map((tab)=>(
                        <Link key={tab.path} to={tab.path} sx={ location.pathname === tab.path && {color:"#0124d4"}}>
                              <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} >
                                       {tab.icon}
                                       <Typography>{tab.name}</Typography>
                              </Stack>
                        </Link>
                    ))
                 }
                  <Link onClick={logoutHandler} >
                        <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} >
                                <ExitToAppIcon />
                                <Typography>Logout</Typography>
                        </Stack>
                  </Link>
            </Stack>
    </Stack>)
}





const AdminLayout = ({children}) => {

 const {isAdmin} = useSelector((state)=> state.auth);
 
 const [isMobile, setIsMobile] = useState(false);

 const handleMobile = () => {
   return setIsMobile((prev) => !prev);
 }


 const handleClose = () => {
    return setIsMobile(false);
 }

 if(!isAdmin) return <Navigate to="/admin" />

  return (
            <Grid container minHeight={"100vh"} >
                  <Box sx={{display:{xs:"block", md:"none"}, position:"fixed", right: "1rem", top: "1rem", }}>
                     <IconButton onClick={handleMobile} sx={{color:"#FFFFFF"}}>
                         {
                            isMobile ? <CloseIcon /> :   <MenuIcon />
                         }
                      </IconButton>
                  </Box>


                  <Grid item md={4} lg={3} sx={{display:{ xs: "none", md:"block"}, bgcolor:"#141622", color:"#FFFFFF"}}>
                       <Sidebar />
                  </Grid>

                  <Grid item xs={12} md={8} lg={9} sx={{bgcolor:"#181A27", color:"#FFFFFF"}} >
                       {children}
                  </Grid>
                  
                  <Drawer open={isMobile} onClose={handleClose}  >
                          <Sidebar w="50vw"  />
                  </Drawer>
            </Grid>
  )
}

export default AdminLayout