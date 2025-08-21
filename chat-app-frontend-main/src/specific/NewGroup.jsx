import { Button, Dialog, DialogTitle, Skeleton, Stack, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { sampleUser } from '../constants/sampleData'
import UserItem from '../components/shared/UserItem'
import { useInputValidation } from '6pp'
import { useDispatch, useSelector } from 'react-redux'
import { useAvailableFriendsQuery, useNewGroupMutation } from '../redux/api/api'
import { useAsyncMutation, useErrors } from '../hooks/Hook'
import { setIsNewGroup } from '../redux/reducers/misc'
import toast from 'react-hot-toast'


const NewGroup = () => {


  const { isNewGroup } = useSelector((state) => state.misc);

  const dispatch = useDispatch();



  const { isError, isLoading, error, data } = useAvailableFriendsQuery();

  const [newGroup, isLoadingNewGroup ] = useAsyncMutation(useNewGroupMutation);

  const groupName = useInputValidation("")




  const [selectedMembers, setSelectedMembers] = useState([])

  
  // console.log(data);
  const errors = [
     {
         isError,
         error, 
     }
  ]

  useErrors(errors);



  const selectMemberHandler = (id) => {
    
   // setMembers(prev=> prev.map(user=> user._id===id ? {...user, isAdded:!user.isAdded} : user ))

    setSelectedMembers((prev)=> prev.includes(id)
                                        ? prev.filter((curentElement) => curentElement !== id )
                                        : [...prev, id]);
   
  } 
  
  const submitHandler = () => {

      if(!groupName.value) return toast.error("Group name is required!",{style:{background: "#E63946",  color: "#fff",}})

      if(selectedMembers.length < 2) toast.error("Please Select Atleast 3 Members", {style:{background: "#E63946",  color: "#fff",}});

      console.log(groupName.value, selectedMembers);

      // Creating Group 
      newGroup("New group created successfully!",{name: groupName.value, members: selectedMembers})

      closeHandler();
  };

  const closeHandler = () => {

     dispatch(setIsNewGroup(false));

  };

  return (
      <Dialog  onClose={closeHandler} open={isNewGroup}  >
           <Stack   p={{sm:"2rem", xs:"0.5rem"}} width={{sm:"25rem", xs:"16rem"}} spacing={"2rem"}  bgcolor={"#3B3E50"} color={"#38BDF8"}  >
                <DialogTitle textAlign={"center"} variant={{sm:'h4' }} >New Group</DialogTitle>

                <TextField label="Group Name" value={groupName.value} onChange={groupName.changeHandler } />

                <Typography variant="body1" >members</Typography>

                <Stack>
                 { isLoading ? (<Skeleton />) :
                  ( data?.friends?.map((user)=>(
                        <UserItem user={user}  key={user._id} handler={selectMemberHandler} isAdded={selectedMembers.includes(user._id)}  />
                   )))
                 }
                </Stack>

                <Stack direction={"row"} justifyContent={"space-evenly"} >
                     <Button onClick={closeHandler}  variant='contained' color="error" size="large">Cancel</Button>
                     <Button onClick={submitHandler}  disabled={isLoadingNewGroup}  variant='contained' size="large" >Create</Button>
                </Stack>
           </Stack>
      </Dialog>
  )
}

export default NewGroup