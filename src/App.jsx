import ProducList from "./components/ProductList";

const App = () => {
  return (
    <div className="bg-slate-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Product Catalog</h1>
      <ProducList />
    </div>
  );
};

export default App;
