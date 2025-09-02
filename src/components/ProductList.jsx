import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";

const ProducList = () => {
  const { products, loading, error } = useProducts();
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">🛒 Product Catalog</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {!loading &&
          !error &&
          products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
      </div>
    </div>
  );
};

export default ProducList;
