import { AppBar, Backdrop, Badge, Box, IconButton, Toolbar, Tooltip, Typography } from '@mui/material';
import React, { lazy, Suspense, useState } from 'react'
import { Background } from '../../constants/color.js'
import { Add as AddIcon, Group as GroupIcon, Logout as LogoutIcon, Menu as MenuIcon, Notifications as NotificationsIcon, Search as SearchIcon} from "@mui/icons-material"
import { useNavigate } from "react-router-dom"
import axios from 'axios';
import { server } from '../../constants/config.js';
import { useDispatch, useSelector } from 'react-redux';
import { userNotExists } from '../../redux/reducers/auth.js';
import { setIsMobile, setIsNewGroup, setIsNotification, setIsSearch } from '../../redux/reducers/misc.js';
import { resetNotificationCount } from '../../redux/reducers/chat.js';
import toast from 'react-hot-toast';
 

const Header = () => {



   const navigate = useNavigate();


   const dispatch = useDispatch();


   const SearchDialog = lazy(() => import("../../specific/Search"))
   const NotificationDialog = lazy(() => import("../../specific/Notifications"))
   const NewGroupDialog = lazy(() => import("../../specific/NewGroup"))

   
   const { isSearch, isNotification, isNewGroup } = useSelector((state) => state.misc );
   const { notificationCount } = useSelector((state) => state.chat );



   const handleMobile = () =>  dispatch(setIsMobile(true));
   

   const openSearch = () => {
         dispatch(setIsSearch(true));
   }

   const openNewGroup = () => {
       dispatch(setIsNewGroup(true));
   }

   const navigateToGroup = () => {
         navigate("/groups");
   }

   const openNotification = () =>{
     dispatch(setIsNotification(true))
     dispatch(resetNotificationCount())
   }

   const logoutHandler = async() => {
         
         try {
            const {data} = await axios.get(
                `${server}/api/v1/user/logout`,
                {withCredentials: true}
            )   

            dispatch(userNotExists());

            toast.success(data.message,{style:{  background: "#4CAF50", color: "#fff",}} );
         } catch (error) {
            toast.error(error?.response?.data?.message || "Somthing Went Wrong",{style:{background: "#E63946",  color: "#fff",}})
         }
   }


  return <>
          
          <Box sx={{flexGrow: 1}} height={"4rem"} >
                <AppBar position="static" sx={{bgcolor: Background}}>
                     <Toolbar>
                           <Typography variant="h6" sx={{display:{xs:"none", sm:"block"}}}>Developed by Deepanshu Singh</Typography>
                           <Box sx={{display:{xs:"block", sm:"none"}}}>
                                <IconButton color="inherit" onClick={handleMobile}>
                                    <MenuIcon />
                                </IconButton>
                           </Box>
                           <Box sx={{flexGrow:1,}} />
                           <Box>
                                <IconBtn titel={"Search"}  icon={<SearchIcon  sx={{ color: "#00FFFF" }}  />} onClick={openSearch}/>
                
                                <IconBtn titel={"New Group"} icon={<AddIcon sx={{ color: "#00FF00" }} />} onClick={openNewGroup} />
                                
                                <IconBtn titel={"Mange Groups"} icon={<GroupIcon sx={{ color: "#1E90FF" }} />}  onClick={navigateToGroup} />

                                <IconBtn value={notificationCount} titel={"Notifications"} icon={<NotificationsIcon sx={{ color: "#8A2BE2" }} />} onClick={openNotification} />

                                <IconBtn titel="Logout" icon={<LogoutIcon sx={{ color: "#FF3B30" }} />}  onClick={logoutHandler} />
                           </Box>
                     </Toolbar>
                </AppBar>
          </Box>
          
          {isSearch && (
              <Suspense fallback={<Backdrop open />}>
                  <SearchDialog />
              </Suspense>
          )}

          {isNotification && (
              <Suspense fallback={<Backdrop open />}>
                  <NotificationDialog />
              </Suspense>
          )}

          {isNewGroup && (
              <Suspense fallback={<Backdrop open />}>
                  <NewGroupDialog />
              </Suspense>
          )}

  </>
}

const IconBtn = ({titel, icon , onClick, value}) => {
   return (
       <Tooltip title={titel}>
            <IconButton color="inherit" size="large" onClick={onClick}>
                {
                    value ? <Badge badgeContent={value} color='error' >{icon}</Badge> : icon 
                }
            </IconButton>
       </Tooltip>
   )
}

export default Header