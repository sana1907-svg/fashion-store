"use client";

import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {

  const { cart } = useContext(CartContext);

  return (

    <nav className="navbar">

      <h2 className="logo">

        Fashion Store

      </h2>

      <div className="links">

        <Link href="/">Home</Link>

        <Link href="/cart">

          Cart ({cart.length})

        </Link>

      </div>

    </nav>

  );

}