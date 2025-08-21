import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { server } from '../../constants/config';




const api = createApi({

    reducerPath:"api",
    baseQuery:fetchBaseQuery({baseUrl: `${server}/api/v1`}),
    tagTypes: ["Chat", "User", "Message","Admin"],           // casing mean temporary store data after fetching


    // This is a RTK Query endpoint definition

    endpoints: (builder) => (
        {
            myChats: builder.query(
                {
                    query:()=>(
                        {
                           url: "/chat/my",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Chat"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            searchUser: builder.query(
                {
                    query:(name)=>(
                        {
                           url: `/user/search?name=${name}`,
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["User"],    // In query providesTags: ["User"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["User"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            sendFriendRequest: builder.mutation(
                {
                    query:(data)=>(
                        {
                           url:"/user/send-request",
                           method:"PUT",
                           credentials:"include",
                           body:data,
                        }
                    ),
                    invalidatesTags: ["User"],
                }
            ),
            getNotifications: builder.query(
                {
                    query:()=>(
                        {
                           url:"/user/notification",
                           credentials:"include",
                        }
                    ),
                    keepUnusedDataFor: 0,             // that mean we not allow to caching
                }
            ),
            acceptFriendRequest: builder.mutation(
                {
                    query:(data)=>(
                        {
                           url:"/user/accept-request",
                           method:"PUT",
                           credentials:"include",
                           body:data,
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            chatDetails: builder.query(
                {
                    query:({chatId, populate = false})=>{
                        
                        let url = `/chat/${chatId}`;
                        if(populate) url +="?populate=true";
                       
                        return {
                           url,
                           credentials:"include",
                        }
                    },
                    providesTags: ["Chat"],
                }
            ),
            getMessages: builder.query(
                {
                    query:({chatId, page})=>(
                       {
                          url:`/chat/message/${chatId}?page=${page}`,
                          credentials:"include",
                       }
                    ),
                    keepUnusedDataFor: 0,
                }
            ),
            sendAttachments: builder.mutation(
                {
                    query:(data)=>(
                        {
                           url:"/chat/message",
                           method:"POST",
                           credentials:"include",
                           body:data,
                        }
                    ),
                }
            ),
            myGroups: builder.query(
                {
                    query:()=>(
                        {
                           url: "/chat/my/group",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Chat"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            availableFriends: builder.query(
                {
                    query:(chatId)=>{
                        
                        let url = `/user/friends`;
                        if(chatId) url +=`?chatId=${chatId}`;
                       
                        return {
                           url,
                           credentials:"include",
                        }
                    },
                    providesTags: ["Chat"],
                }
            ),
            newGroup: builder.mutation(
                {
                    query:({name, members})=>(
                        {
                           url:"/chat/new",
                           method:"POST",
                           credentials:"include",
                           body:{name, members},
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            renameGroup: builder.mutation(
                {
                    query:({chatId, name})=>(
                        {
                           url:`/chat/${chatId}`,
                           method:"PUT",
                           credentials:"include",
                           body:{name},
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            removeGroupMember: builder.mutation(
                {
                    query:({ userID, chatId })=>(
                        {
                           url:`/chat/removemember`,
                           method:"PUT",
                           credentials:"include",
                           body:{ userID, chatId },
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            addGroupMembers: builder.mutation(
                {
                    query:({chatId, members})=>(
                        {
                           url:`/chat/addmembers`,
                           method:"PUT",
                           credentials:"include",
                           body:{chatId, members},
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            deleteChat: builder.mutation(
                {
                    query:(chatId)=>(
                        {
                           url:`/chat/${chatId}`,
                           method:"DELETE",
                           credentials:"include",
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            leaveGroup: builder.mutation(
                {
                    query:(chatId)=>(
                        {
                           url:`/chat/leave/${chatId}`,
                           method:"DELETE",
                           credentials:"include",
                        }
                    ),
                    invalidatesTags: ["Chat"],
                }
            ),
            dashBoardData: builder.query(
                {
                    query:()=>(
                        {
                           url: "/admin/stats",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Admin"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            adminPageUserData: builder.query(
                {
                    query:()=>(
                        {
                           url: "/admin/users",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Admin"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            adminPageChatData: builder.query(
                {
                    query:()=>(
                        {
                           url: "/admin/chats",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Admin"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            adminPageMessageData: builder.query(
                {
                    query:()=>(
                        {
                           url: "/admin/messages",
                           credentials: "include",  // same-origin :- domain same both backend and frontend
                        }
                    ),
                    providesTags: ["Admin"],    // In query providesTags: ["Chat"], which contain fetch cashing data witch is muteted by  invalidateTags: ["Chat"], witch do again refetch case after muteted
                                               // finally query data using :- providesTags: ["Chat"] and mutation done by using:- invalidateTags: ["Chat"]
                }
            ),
            
        }
    )
});



export default api


 // useLazyMyChatsQuery, :- this is call than get Chat data
 // useLazyMyChatsQuery :- this is use when tigger this function than fetch the data
 // useSendFriendRequestMutation :- this is use for mutation of data
export const { 

                 useMyChatsQuery,          
                 useLazySearchUserQuery, 
                 useSendFriendRequestMutation,
                 useGetNotificationsQuery,
                 useAcceptFriendRequestMutation,
                 useChatDetailsQuery,
                 useGetMessagesQuery,
                 useSendAttachmentsMutation,
                 useMyGroupsQuery,
                 useAvailableFriendsQuery,
                 useNewGroupMutation,
                 useRenameGroupMutation,
                 useRemoveGroupMemberMutation,
                 useAddGroupMembersMutation,
                 useDeleteChatMutation,
                 useLeaveGroupMutation,
                 useDashBoardDataQuery,
                 useAdminPageUserDataQuery,
                 useAdminPageChatDataQuery,
                 useAdminPageMessageDataQuery,
                 

             } = api     
                                                                   