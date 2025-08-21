

export const sampleChats = [


  {
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"Mahender Singh Dhoni",
    _id:"1",
    groupChat:false,
    members:["1", "2"],
  },
  {
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"Krishna Singh",
    _id:"2",
    groupChat:false,
    members:["1", "2"],
  },

]




export const sampleUser = [
  {
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"Mahender Singh Dhoni",
    _id:"1",
  },
  {
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"Krishna Singh",
    _id:"2",
  },
]



export const sampleNotification = [
  {
     sender:{
         avatar:["https://www.w3schools.com/howto/img_avatar.png"],
         name:"Mahender Singh Dhoni",
     },
    _id:"1",
  },
  {
     sender:{
         avatar:["https://www.w3schools.com/howto/img_avatar.png"],
         name:"Krishna Singh",
     },
    _id:"2",
  },
]




export const sampleMessage = [
  {
    attachments:[],
    content: "Deepanshu Ka Message hai",
    _id: "ahsgdvuqwgdhjbvfc",
    sender:{
      _id:"augdwlf",
      name:"Krishna Singh",
    },
    chat: "ChatId",
    createdAt: "2024-02-12T10:41:30.630Z",
  },
  {
    attachments:[
      {
        public_id:"vaaaaaaaah2",
        url:"https://www.w3schools.com/howto/img_avatar.png",
      },
    ],
    content: "",
    _id: "ahsgdvuqwgdhjbvfc2",
    sender:{
      _id:"augdwlfb",
      name:"Krishna Singh 2",
    },
    chat: "ChatId2",
    createdAt: "2024-02-12T10:41:30.630Z",
  }
]




export const dashBoardData = {
     users:[
        {
          name:"Deepanshu",
          avatar:"https://www.w3schools.com/howto/img_avatar.png",
          _id: "1",
          username: "XYZ",
          friends: 20,
          groups: 5,

        },
        {
          name:"Himanshu",
          avatar:"https://www.w3schools.com/howto/img_avatar.png",
          _id: "2",
          username: "XYm",
          friends: 234,
          groups: 66,
          
        },
        {
          name:"Rahul",
          avatar:"https://www.w3schools.com/howto/img_avatar.png",
          _id: "3",
          username: "XYdgs",
          friends: 20,
          groups: 5,
          
        },
        {
          name:"Himanshu Singh",
          avatar:"https://www.w3schools.com/howto/img_avatar.png",
          _id: "4",
          username: "XYZcbjdhclw",
          friends: 238473,
          groups: 46714,
          
        },
     ],

     chats:[
         {
          name:"Rohan Singh",
          avatar:["https://www.w3schools.com/howto/img_avatar.png", ],
          _id: "1",
          groupChat: false,
          members: [{_id:"1", avatar:"https://www.w3schools.com/howto/img_avatar.png"}, {_id:"2", avatar:"https://www.w3schools.com/howto/img_avatar.png"}],
          totalMembers: 2,
          totalMessage: 20,
          creator: {
            name: "Deepanshu Singh",
            avatar:"https://www.w3schools.com/howto/img_avatar.png",  
          },
         },
         {
          name:"Rohan Singh",
          avatar:["https://www.w3schools.com/howto/img_avatar.png"],
          _id: "2",
          groupChat: false,
          members: [{_id:"1", avatar:"https://www.w3schools.com/howto/img_avatar.png"}, {_id:"2", avatar:"https://www.w3schools.com/howto/img_avatar.png"},],
          totalMembers: 2,
          totalMessage: 30,
          creator: {
            name: "Deepanshu Singh",
            avatar:"https://www.w3schools.com/howto/img_avatar.png",  
          },
         },   
         {
          name:"Rohan Singh",
          avatar:["https://www.w3schools.com/howto/img_avatar.png"],
          _id: "3",
          groupChat: false,
          members: [{_id:"1", avatar:"https://www.w3schools.com/howto/img_avatar.png"}, {_id:"2", avatar:"https://www.w3schools.com/howto/img_avatar.png"}, ],
          totalMembers: 2,
          totalMessage: 50,
          creator: {
            name: "Deepanshu Singh",
            avatar:"https://www.w3schools.com/howto/img_avatar.png",  
          },
         },
     ],

     messages:[
        {
          attachments:[],
          content: "jsaaa geyd weigf egdefi",
          _id: "csgavdvaiydhwqyi",
          sender:{
            _id: "user._id",
            name: "Chaman",
          },
          chat: "ChatId",
          createdAt: "2024-02-12T10:41:30.630Z",
        }
     ]

} 



