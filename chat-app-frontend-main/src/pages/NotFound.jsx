import { Error as ErrorIcon } from '@mui/icons-material'
import { Container, Stack, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
     <Container container="lg" sx={{height:"100vh", bgcolor:"#1E1E2E"}} maxWidth="lg" >
       <Stack alignItems={"center"}  spacing={"2rem"} justifyContent={"center"} height={"100%"}  >
          <ErrorIcon sx={{fontSize:"10rem"}} color={"error"} />
          <Typography variant="h1" color='#FF4C4C' >404</Typography>
          <Typography variant="h4" color='#FF4C4C' >Page Not Found</Typography>
          <Link to="/"  style={{  color: "#03A9F4", textDecoration: "none", fontWeight: "bold", fontSize: "18px",  padding: "10px 20px", borderRadius: "5px", backgroundColor: "#E0F7FA", display: "inline-block", transition: "background-color 0.3s, color 0.3s" }} >Go back to home</Link>
       </Stack>
     </Container>
  )
}

export default NotFound