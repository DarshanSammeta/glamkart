interface CheckoutSummaryProps {
  subtotal: number;
  shipping: number;
  onPlaceOrder: () => void;
}

export default function CheckoutSummary({ subtotal, shipping, onPlaceOrder }: CheckoutSummaryProps) {
  const total = subtotal + shipping;
  return (
    <div className="bg-white p-6 rounded shadow flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      <div className="flex justify-between">
        <span>Shipping</span>
        <span>₹{shipping}</span>
      </div>
      <div className="flex justify-between font-semibold text-gray-900">
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      <button
        onClick={onPlaceOrder}
        className="bg-green-600 hover:bg-green-700 text-white py-3 rounded font-semibold mt-4"
      >
        PLACE ORDER
      </button>
    </div>
  );
}
