import API from "./api";

 export const  getAllOrders = async()=>{
    const {data}= await API.get("/order/getAllOrder")
    return data;
}
export const updateOrder =async(id ,status)=>{
    const {data}= await API.patch(`/order/${id}/status`,{status})
    return data
}
export const confirmOrder =async()=>{
    const {data}= await API.post("/order/confirm");
    return data ;
}
export async  function getMyOrder(){
  const {data}= await API.get("/order/getMyOrder");
  return data   
}