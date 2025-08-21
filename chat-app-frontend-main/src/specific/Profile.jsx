import React from 'react'
import moment from 'moment'

import { Avatar, Stack, Typography } from '@mui/material'
import { Face as FaceIcon, AlternateEmail as AlternateEmailIcon, CalendarMonth as CalendarMonthIcon } from "@mui/icons-material"
import { transFormImage } from '../lib/features'



const Profile = ({user}) => {
  return (
           <Stack spacing={"2rem"} direction={"column"} alignItems={"center"}  >

               <Avatar src={ transFormImage(user?.avatar?.url) } sx={{width: 200, height: 200, objectFit: "contain", marginBottom: "1rem", border: "5px solid white"}}   />

               <ProfileCard heading={"Bio"} text={user?.bio} />

               <ProfileCard heading={"Username"} text={user?.username}  Icon={<AlternateEmailIcon  sx={{ color: "#B39DDB", marginRight: "4px" }} />} />

               <ProfileCard heading={"Name"} text={user?.name} Icon={<FaceIcon sx={{ color: "#32CD32", fontSize: 40 }} />} />
               
               <ProfileCard heading={"Joined"} text={moment(user?.createdAt).fromNow()} Icon={<CalendarMonthIcon sx={{ color: "#00FFFF", fontSize: 40 }} />} />

           </Stack>
  )
}




const ProfileCard = ({text, Icon, heading}) => (
       
       <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} color={"white"} textAlign={"center"} >

                {Icon && Icon} 

                <Stack>

                     <Typography variant='body1'>{text}</Typography>
                     <Typography color='#38BDF8' variant='caption'>{heading}</Typography>

                </Stack>
       </Stack>
)

export default Profile