import { useState } from "react";
import { confirmOrder } from "../api/orderService";
import useCart from "../hooks/useCart";
export default function Cart() {
  const { cartItems, totalCount, totalPrice, incrise, decrise, handleRemove } =
    useCart();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
console.log("CART ITEMS FRONTEND :", cartItems);
  async function handleChekOut() {
    try {
      setLoading(true);
      setMessage("");
      await confirmOrder();
      setMessage("order added with success");
    } catch (error) {
      console.log("error is ", error);
      console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
      setMessage(
        error.response?.data?.message || "somthing is worrnig try agin ",
      );
    } finally {
      setLoading(false);
    }
  }
    return (
      <>
        <div className="cart-container">
          <div className="cart-info">
            <h2> cart :{totalCount}</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cartItems.map((item) => (
                <div className="cart-item" key={item._id}>
                  <h3>{item.product.name}</h3>
                  <p>quantity:{item.quantity}</p>
                  <p>price: {item.product.price}</p>
                  <div className="cart-action">
                    <button onClick={() => decrise(item.product._id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => incrise(item.product._id)}>+</button>
                    <span
                      className="btn-remove"
                      onClick={() => handleRemove(item.product._id)}
                    >
                      🗑️
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
          <h2 className="price">Total : {totalPrice}</h2>
          <button
           onClick={handleChekOut} disabled={loading || cartItems.length ==0}>
            {
              loading?"processing": "confirm Order"
            }
          </button>
        </div>
      </>
    );
  }

