import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col bg-white p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 mb-4 object-cover"
      />

      <h2 className="text-xl font-semibold">{product.name}</h2>

      <p className="text-sm text-gray-500 mb-2">{product.description}</p>

      <strong className="block text-lg font-bold mb-3">
        ${product.price.toFixed(2)}
      </strong>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded transition hover:bg-blue-700 cursor-pointer"
        onClick={() => addToCart(product)}
      >
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
