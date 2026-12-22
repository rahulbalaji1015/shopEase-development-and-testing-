
import type { CartItem } from "../types";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

function Cart({
  items,
  onUpdateQuantity,
  onRemove,
  onCheckout
}: CartProps) {
  const total = items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <section className="cart">
      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div className="cart-item" key={item.product.id}>
              <div>
                <strong>{item.product.name}</strong>
                <p>
                  ₹{item.product.price.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="quantity-controls">
                <button
                  onClick={() =>
                    onUpdateQuantity(
                      item.product.id,
                      item.quantity - 1
                    )
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    onUpdateQuantity(
                      item.product.id,
                      item.quantity + 1
                    )
                  }
                  disabled={item.quantity >= item.product.stock}
                >
                  +
                </button>
              </div>

              <button
                className="remove-button"
                onClick={() => onRemove(item.product.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>
            Total: ₹{total.toLocaleString("en-IN")}
          </h3>

          <button
            onClick={onCheckout}
            className="checkout-button"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;
