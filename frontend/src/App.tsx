
import { useEffect, useState } from "react";

import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

import { getProducts, createOrder } from "./services/api";

import type {
  Product,
  CartItem
} from "./types";

import "./App.css";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load products"
      );
    }
  }

  function addToCart(product: Product) {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        if (existing.quantity >= product.stock) {
          return previous;
        }

        return previous.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { product, quantity: 1 }];
    });
  }

  function updateQuantity(id: number, quantity: number) {
    setCart((previous) =>
      previous.map((item) =>
        item.product.id === id
          ? {
              ...item,
              quantity: Math.min(
                Math.max(1, quantity),
                item.product.stock
              )
            }
          : item
      )
    );
  }

  function removeFromCart(id: number) {
    setCart((previous) =>
      previous.filter((item) => item.product.id !== id)
    );
  }

  async function placeOrder(
    customerName: string,
    email: string
  ) {
    try {
      setLoading(true);
      setError("");

      await createOrder({
        customerName,
        email,
        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity
        }))
      });

      setCart([]);
      setShowCheckout(false);
      setMessage("Your order has been placed successfully!");

      await loadProducts();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Order failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>ShopEase</h1>
        <p>Your Online Shopping Destination</p>
        <span>
          Cart Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}
        </span>
      </header>

      <main>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        {!showCheckout ? (
          <>
            <h2>Our Products</h2>

            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>

            <Cart
              items={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onCheckout={() => {
                setMessage("");
                setShowCheckout(true);
              }}
            />
          </>
        ) : (
          <Checkout
            onPlaceOrder={placeOrder}
            onCancel={() => setShowCheckout(false)}
            loading={loading}
          />
        )}
      </main>
    </div>
  );
}

export default App;
