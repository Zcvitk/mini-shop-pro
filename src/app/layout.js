import Footer from "@/components/Footer";
import "./globals.css";

import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F5F3F0] text-[#1A1A1A] antialiased">
        <CartProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "#FFFFFF",
                color: "#1A1A1A",
                border: "1px solid #E5E1DC",
              },
            }}
          />

          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
