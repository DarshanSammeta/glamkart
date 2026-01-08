interface CartSummaryProps {
  subtotal: number;
  onCheckout: () => void;
}

export default function CartSummary({ subtotal, onCheckout }: CartSummaryProps) {
  return (
    <div className="border p-4 rounded bg-white flex flex-col gap-4">
      <h3 className="font-semibold text-lg">Price Details</h3>
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      <div className="flex justify-between">
        <span>Delivery</span>
        <span className="text-green-600">FREE</span>
      </div>
      <div className="flex justify-between font-semibold text-gray-9000">
        <span>Total</span>
        <span>₹{subtotal}</span>
      </div>
      <button
        onClick={onCheckout}
        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded mt-4"
      >
        PROCEED TO CHECKOUT
      </button>
    </div>
  );
}
