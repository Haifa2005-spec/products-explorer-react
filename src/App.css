
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ItemDetails from "./pages/ItemDetails";
import AddItem from "./pages/AddItem";
import NotFound from "./pages/NotFound";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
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

  function handleAddProduct(newProduct) {
    setProducts((previousProducts) => [
      newProduct,
      ...previousProducts,
    ]);
  }

  return (
    <BrowserRouter>
      <Navbar />

      {loading ? (
        <p className="text-center mt-10 text-xl">
          Loading products...
        </p>
      ) : error ? (
        <p className="text-center mt-10 text-red-600">
          {error}
        </p>
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              <Home products={products} />
            }
          />

          <Route
            path="/items/:id"
            element={
              <ItemDetails products={products} />
            }
          />

          <Route
            path="/add-item"
            element={
              <AddItem onAddProduct={handleAddProduct} />
            }
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
