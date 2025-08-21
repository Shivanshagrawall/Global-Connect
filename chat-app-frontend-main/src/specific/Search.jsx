import React, { useEffect, useState } from 'react'
import {useInputValidation} from "6pp"

import { Dialog, DialogTitle, InputAdornment, List, ListItem, ListItemText, Stack, TextField } from '@mui/material'
import {Search as SearchIcon} from "@mui/icons-material"
import UserItem from '../components/shared/UserItem';
                                                                                        //import { sampleUser } from '../constants/sampleData';
import { useDispatch, useSelector } from 'react-redux';
import { setIsSearch } from '../redux/reducers/misc';
import { useLazySearchUserQuery, useSendFriendRequestMutation } from '../redux/api/api';
import toast from 'react-hot-toast';
import { useAsyncMutation } from '../hooks/Hook';




const Search = () => {


  const { isSearch } = useSelector((state) => state.misc ) 


  const [ searchUser ] = useLazySearchUserQuery()                // searchUser is a trigger function because it is obtain by useLasySearchUserQueary
  const [ sendFriendRequest, isLoadingSendFriendRequest ] = useAsyncMutation(useSendFriendRequestMutation);   // useAsyncMutation function return an array and this array obtain in diff file using array we take data or function any other name through this 



  const dispatch = useDispatch();

  const search = useInputValidation("");

  const [users, setUsers] = useState([])



  const addFriendHandler = async(id) => {
     await sendFriendRequest("Sending Friend Request...", {userID:id})
  }
  

  const searchCloseHandler = () => dispatch(setIsSearch(false));



  useEffect(()=>{
      
   const timeOutId = setTimeout(()=>{           // debouncing concept :- Debouncing is a programming technique that delays function execution until a certain amount of time has passed since the last invocation
      
       searchUser(search.value)
                .then(({data}) => setUsers(data.users))
                .catch((e)=> console.log(e));

   }, 1000)          

   return () => {
      clearTimeout(timeOutId);
   }
     
  },[search.value]);

  return (
            <Dialog open={isSearch} onClose={searchCloseHandler} >
                    <Stack p={{sm:"2rem", xs:"0.5rem"}} width={{sm:"25rem", xs:"16rem"}} spacing={"2rem"}  bgcolor={"#3B3E50"} color={"#38BDF8"}     >
                          <DialogTitle textAlign={"center"} variant={{sm:'h4' }} >Find People</DialogTitle>
                          <TextField label="" value={search.value} onChange={search.changeHandler} variant='outlined' size='small'
                            InputProps={{
                                startAdornment: (
                                  <InputAdornment position='start' >
                                     <SearchIcon  />
                                  </InputAdornment>
                                )
                            }} 
                          />
                          <List >
                                 {
                                    users.map((user)=>(
                                       <UserItem user={user}  key={user._id} handler={addFriendHandler} handlerIsLoading={isLoadingSendFriendRequest} />
                                    ))
                                 }
                          </List>
                    </Stack>   
            </Dialog>
  )
}

export default Search