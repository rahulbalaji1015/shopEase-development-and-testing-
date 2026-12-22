
import { useState } from "react";

interface CheckoutProps {
  onPlaceOrder: (
    customerName: string,
    email: string
  ) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

function Checkout({
  onPlaceOrder,
  onCancel,
  loading
}: CheckoutProps) {
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    await onPlaceOrder(customerName, email);
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Checkout</h2>

      <label>Customer Name</label>
      <input
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />

      <label>Email Address</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Placing Order..." : "Place Order"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default Checkout;
