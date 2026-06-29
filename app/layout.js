import "./globals.css";
import CartProvider from "../context/CartContext";

export const metadata = {
  title: "Fashion Store",
  description: "Online Fashion Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
         <CartProvider>

          {children}

        </CartProvider>
      </body>
    </html>
  );
}