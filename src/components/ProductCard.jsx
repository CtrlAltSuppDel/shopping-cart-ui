const ProductCard = ({ product }) => {
  return (
    <div className="flex flex-col bg-white p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 mb-4 object-cover"
      />

      <h2 className="text-xl font-semibold">{product.name}</h2>

      <p className="text-sm text-gray-500 mb-2">{product.description}</p>

      <strong className="block text-lg font-bold">
        ${product.price.toFixed(2)}
      </strong>
    </div>
  );
};

export default ProductCard;
