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
  if (loading) return <p> please wait ...</p>;
  return (
    <div>
      <h2>My orders </h2> 
      <h3>nombre of my order is :</h3>
      {orders.length === 0 ? (
        <p>you haven't a command </p>
      ) : (
        <p> you have a {orders.length} commande(s)</p>
      )}{" "}
      <table>
        <thead>
          <tr>
            <th>orderId</th>
            <th>Producs</th>
            <th>Total Price </th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>

              <td>
                {order.items?.map((item) => (
                  <div key={item._id}>
                    {item.product.name}
                    {item.price} - quantity :{item.quantity}
                  </div>
                ))}
              </td>
              <td>{order.totalPrice}DT</td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default UserOrder;
