
function ProductDetails({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-2xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4">
        {product.title}
      </h2>

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-64 h-64 object-contain mx-auto"
      />

      <p className="text-gray-700 mt-4">
        {product.description}
      </p>

      <p className="text-blue-600 font-bold mt-3">
        Price: ${product.price}
      </p>

      <p className="mt-2">
        Rating: ⭐ {product.rating}
      </p>

      <p className="mt-2">
        Category: {product.category}
      </p>

      <button
        onClick={onClose}
        className="bg-gray-700 text-white px-4 py-2 rounded-lg mt-4 hover:bg-gray-800"
      >
        Close Details
      </button>
    </div>
  );
}

export default ProductDetails;
