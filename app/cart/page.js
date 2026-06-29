"use client";

import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import Link from "next/link";

export default function Cart() {

  const { 
    cart, removeFromCart ,
    increaseQuantity,
    decreaseQuantity 
  } = useContext(CartContext);

  const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

  return (

    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <p>Your cart is empty.</p>

      ) : (

        cart.map((item, index) => (

          <div className="cart-item" key={index}>

            <img src={item.image} alt={item.name} />

            <div>

              <h3>{item.name}</h3>

              <p>Price: ${item.price}</p>

              <p>Quantity: {item.quantity}</p>
            
                <div className="quantity">

                   <button onClick={() => decreaseQuantity(item.id)}>

                   -

                   </button>

                   <span>{item.quantity}</span>

                   <button onClick={() => increaseQuantity(item.id)}>

                   +

                   </button>

                </div>
              <button className="remove-btn"
                 onClick={() => removeFromCart(item.id)}
              >
                 Remove
              </button>

            </div>

          </div>

        ))

      )}
      <h2>Total: ${total}</h2>

      <Link href="/checkout">

        <button className="checkout-btn">

          Checkout

        </button>

      </Link>

    </div>

  );

}