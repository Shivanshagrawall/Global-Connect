import moment from "moment";


const fileFormate = (url) => {
  
     const fileExtention = url.split(".").pop();

     if(fileExtention === "mp4" || fileExtention === "webm" || fileExtention === "ogg"){
        return "video";
     }

     if(fileExtention === "mp3" || fileExtention === "wav"){
        return "audio";
     }

     if(fileExtention === "png" || fileExtention === "jpg" || fileExtention === "jpeg" || fileExtention === "gif"){
        return "image";
     }

     return "file";

};




// const MODIFY_CLOUDINARY_URL = /dpr_auto/w_200
// https://res.cloudinary.com/dd2edschd/image/upload${MODIFY_CLOUDINARY_URL}/v1741358327/e404072f-2091-4e58-ac36-7fefe728ab8a.jpg
const transFormImage = (url = "", width = 100) => {
     
      const newUrl = url.replace("upload/", `upload/dpr_auto/w_${width}/`);
     

      return newUrl;

}



const getLast7Days = () => {

   const currentDate = moment();

   const last7Days = [];

   for(let i=0; i< 7; i++){
      const dayDate = currentDate.clone().subtract(i, "days");
      const day = dayDate.format("ddd");
      last7Days.unshift(day);
   }

   return last7Days;
};




const getOrSaveFromLocalStorage  = ({key, value, get}) => {

     if(get) return localStorage.getItem(key) ? JSON.parse(localStorage.getItem(key)) : null ;

     else localStorage.setItem(key, JSON.stringify(value));
}






export {
         fileFormate,
         transFormImage,
         getLast7Days,
         getOrSaveFromLocalStorage,
}