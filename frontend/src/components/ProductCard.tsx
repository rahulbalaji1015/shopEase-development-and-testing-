
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onAddToCart
}: ProductCardProps) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <span className="category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <h2>
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <p>Available stock: {product.stock}</p>

        <button
          disabled={product.stock <= 0}
          onClick={() => onAddToCart(product)}
        >
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
