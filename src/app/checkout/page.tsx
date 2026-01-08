"use client";

import { useState } from "react";
import AddressForm from "@/src/components/checkout/AddressForm";
import CheckoutSummary from "@/src/components/checkout/CheckoutSummary";

const initialCart = [
  { id: 1, title: "Matte Lipstick – Rose Pink", price: 499, quantity: 2 },
  { id: 2, title: "Vitamin C Face Serum", price: 699, quantity: 1 },
];

export default function CheckoutPage() {
  const [address, setAddress] = useState(null);

  const subtotal = initialCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0; // free shipping

  const handlePlaceOrder = () => {
    alert("Order Placed Successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto p-4 grid md:grid-cols-3 gap-6">
      {/* Left – Address Form */}
      <div className="md:col-span-2">
        <AddressForm onSave={setAddress} />
      </div>

      {/* Right – Order Summary */}
      <CheckoutSummary subtotal={subtotal} shipping={shipping} onPlaceOrder={handlePlaceOrder} />
    </div>
  );
}
