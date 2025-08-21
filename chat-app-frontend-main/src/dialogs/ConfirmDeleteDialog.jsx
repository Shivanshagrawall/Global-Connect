import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack } from '@mui/material'
import React from 'react'

const ConfirmDeleteDialog = ({open, handleClose, deleteHandler}) => {
  return (
    <Dialog open={open} onClose={handleClose}  >
        <Stack  bgcolor={"#3B3E50"} color={"#38BDF8"}   >
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
                 <DialogContentText color='#FFFFFF' >Are you sure you want to delete this group.</DialogContentText>
            </DialogContent>
            <DialogActions>
                 <Button onClick={handleClose} variant="contained" color="error" >No</Button>
                 <Button onClick={deleteHandler} variant="contained" >Yes</Button>
            </DialogActions>
        </Stack>
    </Dialog>
  )
}

export default ConfirmDeleteDialog