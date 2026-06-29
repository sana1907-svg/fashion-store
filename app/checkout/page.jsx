"use client";

import { useState } from "react";

export default function Checkout() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    alert("Order placed successfully!");

  }

  return (

    <div className="checkout">

      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e)=>setAddress(e.target.value)}
        />

        <button type="submit">

          Place Order

        </button>

      </form>

    </div>

  );

}