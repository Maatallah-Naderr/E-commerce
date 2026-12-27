import { useEffect, useState } from "react";
import { getMyOrder } from "../api/orderService";

function UserOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setloading] = useState(false);
  async function getMyOrders() {
    try {
      setloading(true);
      const res = await getMyOrder();
      console.log("res is ", res);
      setOrders(res.orders);
    } catch (error) {
      console.log("error is ", error);
    } finally {
      setloading(false);
    }
  }
  useEffect(() => {
    getMyOrders();
  }, []);
  return (
    <div>
 <h2>My orders </h2>;
 <h3> nombre of my order is : {orders.length} </h3>
{
orders.map((order)=>(
<div key={order._id}>
    <h3>
        order id : {order._id }
    </h3>

</div>

))


}



    </div>

  )
}
export default UserOrder;
