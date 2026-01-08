"use client";

import { useState } from "react";
import CartItem from "@/src/components/cart/CartItem";
import CartSummary from "@/src/components/cart/CartSummary";
import CartHeader from "@/src/components/cart/CartHeader";

const initialCart = [
  {
    id: 1,
    title: "Matte Lipstick – Rose Pink",
    price: 499,
    quantity: 1,
    image: "/products/lipstick.jpg",
  },
  {
    id: 2,
    title: "Vitamin C Face Serum",
    price: 699,
    quantity: 2,
    image: "/products/serum.jpg",
  },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const handleRemove = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleQuantityChange = (id: number, qty: number) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* 🔵 Sticky Cart Header */}
      <CartHeader />

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT – CART ITEMS */}
        <div className="md:col-span-2 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="bg-white p-6 text-center text-gray-500 rounded shadow">
              Your cart is empty
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded shadow-sm">
                <CartItem
                  {...item}
                  onRemove={handleRemove}
                  onQuantityChange={handleQuantityChange}
                />
              </div>
            ))
          )}
        </div>

        {/* RIGHT – SUMMARY */}
        <div className="md:sticky md:top-20 h-fit">
          <CartSummary
            subtotal={subtotal}
            onCheckout={() => alert("Proceed to Checkout")}
          />
        </div>
      </div>
    </>
  );
}
