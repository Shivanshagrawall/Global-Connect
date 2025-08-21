import { useEffect, useState } from "react"
import toast from "react-hot-toast";



const useErrors = (errors=[]) => {
      
    useEffect(()=>{
         errors.forEach(({isError, error, fallback})=>{
             if(isError){
                if(fallback) fallback();
                else  toast.error(error?.response?.data?.message || "Somthing Went Wrong",{style:{background: "#E63946",  color: "#fff",}});
             }
         })
    },[errors])
}



const useAsyncMutation = (mutationHook) => {

    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState(null);

    const [mutate] = mutationHook(); 


    const executeMutaion = async(toastMessage, ...args) => {
           
          setIsLoading(true);
          const toastId = toast.loading(toastMessage || "Data updated successfully!", { style: {background: "#4CAF50",  color: "#fff",  fontWeight: "bold", borderRadius: "8px", padding: "12px", }, icon: "✅",});
          
          
          try {

                 const res = await mutate(...args);
                 if(res.data){
                     toast.success(res?.data?.message || "Somthing Went Wrong!", {id: toastId},   {style:{  background: "#4CAF50", color: "#fff",}, icon: "✅",} );
                     setData(res.data);
                 }else{
                     toast.error(res?.error?.data?.message || "Somthing Went Wrong!",{ id: toastId } ,{style:{background: "#E63946",  color: "#fff",}})
                 }

          } catch (error) {

                  console.log(error);
                  toast.error("Somthing went wrong!", { id: toastId }, {style:{background: "#E63946",  color: "#fff",}});

          } finally {

             setIsLoading(false);

          }

    }


    return [ executeMutaion, isLoading, data ];

}




const useSocketEvents = (socket, handlers) => {
         
    useEffect(()=>{
        
       Object.entries(handlers).forEach(([event, handler])=>{
           socket.on(event, handler);
                                                            //console.log(a);
       })
       
 
       return () => {
           Object.entries(handlers).forEach(([event, handler])=>{
               socket.off(event, handler);
           })
       }

    },[socket, handlers])
 
}




export {
              useErrors,
              useAsyncMutation,
              useSocketEvents,
       }