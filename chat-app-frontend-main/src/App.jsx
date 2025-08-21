import React, { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectRoute from './components/auth/ProtectRoute';
import { LayoutLoader } from './components/layout/Loaders';
import axios from 'axios'
import { server } from './constants/config';
import { useDispatch, useSelector } from 'react-redux';
import { userExists, userNotExists } from './redux/reducers/auth';
import {Toaster} from 'react-hot-toast'
import { SocketProvider } from './socket';


const  Home = lazy(()=> import('./pages/Home'));
const Login = lazy(()=> import('./pages/Login'));
const Chat = lazy(()=> import('./pages/Chat'));
const Groups = lazy(()=> import('./pages/Groups'));
const NotFound = lazy(()=> import('./pages/NotFound'));

const AdminLogin = lazy(()=> import('./pages/admin/AdminLogin'));
const DashBoard = lazy(()=> import('./pages/admin/DashBoard'));
const ChatManagement = lazy(()=> import('./pages/admin/ChatManagement'));
const MessageManagement = lazy(()=> import('./pages/admin/MessageManagement'));
const UsersManagements = lazy(()=> import('./pages/admin/UsersManagements'));



 

const App = () => {


  const {user, loader} = useSelector((state) => state.auth)

  const dispatch = useDispatch();

  useEffect(()=>{
    
    axios
         .get(`${server}/api/v1/user/me`, {withCredentials: true} )
         .then(({ data })=> dispatch(userExists(data.data)))                   // sir take data.user but we take data.data because after console.log(data) :- we find:- {success:true, data:...} , sir find:- {success:true, user:...}
         .catch((err)=> dispatch(userNotExists()));

  },[dispatch])



  return loader ? (<LayoutLoader />) :
     ( <BrowserRouter>
          <Suspense fallback={<LayoutLoader />}>
             <Routes>
                <Route element={<SocketProvider>  <ProtectRoute user={user} /> </SocketProvider>}>
                
                   <Route path='/' element={<Home />} />
                   <Route path="/chat/:chatId" element={<Chat />} />
                   <Route path='/groups' element={<Groups /> } />
                </Route>
                <Route element={<ProtectRoute user={!user} redirect="/" />} >
                   <Route path="/login" element={<Login />} />
                </Route>

                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<DashBoard />} />
                <Route path="/admin/group-management" element={<ChatManagement />} />
                <Route path="/admin/message-management" element={<MessageManagement />} />
                <Route path="/admin/user-management" element={<UsersManagements />} />



                <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>

          <Toaster position='bottom-center' />
      </BrowserRouter>
  )
}

export default App