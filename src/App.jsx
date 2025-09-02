import { useEffect, useState } from "react";
import ProducList from "./components/ProductList";

const App = () => {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8000/products");
        if (!res.ok) throw new Error("Failed to fetch data!");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-slate-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Product Catalog</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && <ProducList products={products} />}
    </div>
  );
};

export default App;
