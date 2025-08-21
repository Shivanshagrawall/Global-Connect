
import { Backdrop, Box, Button, CircularProgress, Drawer, Grid, IconButton, Stack, TextField, Tooltip, Typography } from '@mui/material'
import { Add as AddIcon, Delete as DeleteIcon, Done as DoneIcon , Edit as EditIcon, KeyboardBackspace, Menu as MenuIcon } from '@mui/icons-material'
import { Link } from "../components/style/StyledComponents"

import React, { lazy, memo, Suspense, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import AvatarCard from '../components/shared/AvatarCard'
import { sampleChats, sampleUser } from '../constants/sampleData'
import UserItem from '../components/shared/UserItem'
import { useAddGroupMembersMutation, useChatDetailsQuery, useDeleteChatMutation, useMyGroupsQuery, useRemoveGroupMemberMutation, useRenameGroupMutation } from '../redux/api/api'
import { LayoutLoader } from '../components/layout/Loaders'
import { useAsyncMutation, useErrors } from '../hooks/Hook'
import { useDispatch, useSelector } from 'react-redux'
import { setIsAddMember } from '../redux/reducers/misc'

const ConfirmDeleteDialog = lazy(()=> import("../dialogs/ConfirmDeleteDialog"))
const AddMemberDialog = lazy(()=> import("../dialogs/AddMemberDialog") )




//const isAddMember = false;








const Groups = () => {

  const chatId = useSearchParams()[0].get("group");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {isAddMember} = useSelector((state)=> state.misc)

   
  const myGroups = useMyGroupsQuery("");
 // console.log(myGroups.data);
 // console.log("chatId:-", chatId);


  const groupDetails = useChatDetailsQuery({chatId, populate:true}, { skip: !chatId });  // if chatId is available then fetch data    
  console.log(groupDetails.data);


  const [updateGroup, isLoadingGroupName] = useAsyncMutation(useRenameGroupMutation)

  const [removeMember, isLoadingRemoveMember] = useAsyncMutation(useRemoveGroupMemberMutation)
  const [deleteGroup, isLoadingDeleteGroup] = useAsyncMutation(useDeleteChatMutation)
  




  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [confirmDeleteDialog, setConfirmDeleteDialog] = useState(false);

  const [groupName, setGroupName] = useState("");
  const [groupNameUpdatedValue, setGroupNameUpdatedValue] = useState("");


  const [members, setMembers] = useState([]);
 
  
  const errors = [
    {
      isError: myGroups.isError,
      error: myGroups.error,
    },
    {
      isError: groupDetails.isError,
      error: groupDetails.error,
    }
  ]

  useErrors(errors);
  
  useEffect(()=>{

      if(groupDetails.data) {
           setGroupName(groupDetails.data.chat.name);
           setGroupNameUpdatedValue(groupDetails.data.chat.name);
           setMembers(groupDetails.data.chat.members);
      }


      return () => {
           setGroupName("");
           setGroupNameUpdatedValue("");
           setMembers([]);
           setIsEdit(false);
      }

  },[groupDetails.data])





  const navigateBack = () => { navigate("/") }


  const handleMobile = () => {
      setIsMobileMenuOpen((prev) => !prev)
  }


  const handleIsMobileClose = () => setIsMobileMenuOpen(false)


  const updateGroupName = () => {
     setIsEdit(false);
     updateGroup("Updating Group Name", { chatId, name: groupNameUpdatedValue });
    // console.log(groupNameUpdatedValue);
  }


  
  const openConfirmDeleteHandler = () => {
    setConfirmDeleteDialog(true);
    console.log("Delete Group");
  }

  const closeConfiremDeleteHandler = () => {
    setConfirmDeleteDialog(false);
  }

  const openAddMemberHandler = () => {
    
     dispatch(setIsAddMember(true));

     console.log("Add Member");
  }


  const deleteHandler = () => {
    deleteGroup("Deleting Group Successfully!",chatId);
    closeConfiremDeleteHandler();
    navigate('/groups')
  }


  const removeMemberHandler = ( userID ) => {

        removeMember("Removing Member Successfully!", { chatId,  userID });

       // console.log("Remove Member", id);

  }



  useEffect(()=>{
      
     if(chatId){
         setGroupName(`Group Name ${chatId}`);
         setGroupNameUpdatedValue(`Group Name ${chatId}`);
     }

      return () => {              // next time after exicutive useEffect reset
        setGroupName("");
        setGroupNameUpdatedValue("");
        setIsEdit(false);
      }
  },[chatId])



  const IconBtn = <>
            <Box sx={{ display: {xs:"block", sm: "none", position: "fixed", right:"1rem", top:"1rem", }}}  >
               <Tooltip title="menu"  sx={{color:"#FFFFFF"}}>
                   <IconButton  onClick={handleMobile} >
                      <MenuIcon />
                   </IconButton>
               </Tooltip>
            </Box>
            <Tooltip title="back">
                <IconButton  onClick={navigateBack} sx={{position:"absolute", top: "1rem", left: " 1rem", bgcolor: "#FFFFFF", color:"black", ":hover": {bgcolor: "rgba(169, 14, 14, 0.7)",}, }}>
                    <KeyboardBackspace />
                </IconButton>     
            </Tooltip>
  </>
  







  const GroupName = <Stack direction={"row"} alignItems={"center"} justifyContent={"center"} spacing={"1rem"} padding={"3rem"} > 
                
            {
                 isEdit ?(
                  <>
                          <TextField value={groupNameUpdatedValue} onChange={e=> setGroupNameUpdatedValue(e.target.value)} sx={{bgcolor:"white", color:"yellow"}} />
                          <IconButton onClick={updateGroupName} disabled={isLoadingGroupName}  >
                                 <DoneIcon sx={{color:"white", maxWidth:"30"}} />
                          </IconButton>
                  </>
                 ):(
                    <>
                          <Typography variant="h6" color='white'> {groupName} </Typography>
                          <IconButton onClick={()=> setIsEdit(true)}  disabled={isLoadingGroupName}   sx={{color:"#FFFFFF"}}  > <EditIcon sx={{color:"white"}} />   </IconButton>
                    </>
                 )
            }

  </Stack>






  const ButtonGroup = <Stack direction={{sm: "row", xs: "column-reverse"}} spacing={"1rem"} p={{sm:"1rem", xs:"1rem", md:"1rem 4rem", }}  > 
                    
                    <Button onClick={openConfirmDeleteHandler}     size="large" color='error' variant="contained" startIcon={<DeleteIcon />} >Delete Group</Button>
                    <Button onClick={openAddMemberHandler} size="large" variant='contained'  startIcon={<AddIcon />} >Add Member</Button>

  </Stack>



  return myGroups.isLoading ? <LayoutLoader /> :  ( 

         <Grid container height={"100vh"}>
             <Grid item sx={{display:{xs:"none", sm:"block", },}}  sm={4}   >
                   <GroupList myGroups={myGroups?.data?.groups} chatId={chatId}  />
             </Grid>

             <Grid item xs={12} sm={8} sx={{display:"flex" , flexDirection: "column", alignItems: "center", position:"relative", padding: "1rem", }}  bgcolor={"#1E1E2F"}  >
                   {IconBtn}
                   { groupName &&  
                                    <> 
                                        { GroupName  } 
                                        <Typography margin={"2rem"} alignSelf={"flex-start"} variant={"h5"} color='white' >Members</Typography>

                                        <Stack maxWidth={"45rem"} width={"100%"} boxSizing={"boder-box"} padding={{sm: "1rem", xs:"0", md:"1rem 4rem"}} spacing={"2rem"}  height={"50vh"} overflow={"auto"} >
                                               {/* Members Card */}
                                               {
                                                isLoadingRemoveMember ? <CircularProgress /> : members.map((user)=>(
                                                    <UserItem key={user._id} user={user}  handler={removeMemberHandler}  isAdded  styling={{ boxShadow: "0 0 0.5rem 0.2rem rgba(0, 0, 0, 0.2)", padding:"1rem", borderRadius: "1rem",}} />
                                                 ))
                                               }

                                        </Stack>

                                        {ButtonGroup}
                                    </>
                   }
             </Grid>

             {
                isAddMember  &&    <Suspense fallback={ <Backdrop open /> } >
                                            <AddMemberDialog chatId={chatId} />
                                   </Suspense>
             }

             {
                confirmDeleteDialog &&   <Suspense fallback={ <Backdrop open /> } >
                                                   <ConfirmDeleteDialog  open={confirmDeleteDialog}  handleClose={closeConfiremDeleteHandler}  deleteHandler={deleteHandler}   />  
                                         </Suspense>
             }

             <Drawer open={isMobileMenuOpen} onClose={handleIsMobileClose}
               sx={{display:{xs:"block", sm: "none"}}}
             >
                <GroupList w={"50vw"} myGroups={myGroups?.data?.groups} chatId={chatId}  />
             </Drawer>
         </Grid> 
  )
}







const GroupList = ({w="100%", myGroups=[], chatId}) => (
     <Stack width={w}  sx={{ backgroundColor: "#9CA3AF",  }}  overflow={"auto"} height={"100%"}   >
          {
            myGroups.length > 0 ? (
              myGroups.map((group)=> { return  (<GroupListItem key={group._id} group={group} chatId={chatId}  />) })
            ) 
            :(
              <Typography>No group hai</Typography>
            )
          }
     </Stack>
)



const GroupListItem = memo(({group, chatId}) => {
     const {name, avatar, _id} = group;
    
     return (
             <Link to={`?group=${_id}`} 
              onClick={ (e)=> {if(chatId === _id)  e.preventDefault(); }}  >

                 <Stack direction={"1rem"} spacing={"1rem"} alignItems={"center"} >

                     <AvatarCard avatar={avatar} />
                     <Typography>{name}</Typography>

                 </Stack>

             </Link>
    )
})

export default Groups