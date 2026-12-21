
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddItem({ onAddProduct }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !price || !description.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(price) <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: Number(price),
      description: description.trim(),
      thumbnail: "https://dummyjson.com/image/300x300/0088cc/ffffff?text=New+Product",
      rating: 0,
      category: "New",
    };

    onAddProduct(newProduct);
    navigate("/");
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit}>
        <label className="block font-bold mb-2">
          Product Name
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
          placeholder="Enter product name"
        />

        <label className="block font-bold mb-2">
          Price
        </label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
          placeholder="Enter price"
        />

        <label className="block font-bold mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
          placeholder="Enter product description"
          rows="4"
        />

        {error && (
          <p className="text-red-600 mb-4">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddItem;
