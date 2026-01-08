"use client";

import { useState } from "react";

interface AddressFormProps {
  onSave: (address: any) => void;
}

export default function AddressForm({ onSave }: AddressFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, phone, pincode, city, state, address });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Shipping Address</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        required
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        required
      />

      <input
        type="text"
        placeholder="Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        required
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        required
      />

      <input
        type="text"
        placeholder="State"
        value={state}
        onChange={(e) => setState(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        required
      />

      <textarea
        placeholder="Full Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="border px-3 py-2 rounded w-full"
        rows={3}
        required
      />

      <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold">
        Save Address
      </button>
    </form>
  );
}
