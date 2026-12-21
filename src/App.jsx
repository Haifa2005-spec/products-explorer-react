
import { useEffect, useState } from "react";
import "./App.css";

import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <h2 className="text-center text-2xl font-bold p-8">
        Loading products...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="text-center text-red-600 font-bold p-8">
        {error}
      </h2>
    );
  }

  if (products.length === 0) {
    return (
      <h2 className="text-center text-xl p-8">
        No products found.
      </h2>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-slate-900 text-white text-center p-8">
        <h1 className="text-3xl font-bold">
          My Products Store
        </h1>

        <p className="text-gray-300 mt-2">
          Explore Our Products
        </p>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full p-3 mb-6 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            No matching products found.
          </p>
        ) : (
          <ProductList
            products={filteredProducts}
            onViewDetails={setSelectedProduct}
          />
        )}

        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </main>
    </div>
  );
}

export default App;
