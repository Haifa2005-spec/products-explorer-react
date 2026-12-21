
function ProductCard({ product, onViewDetails }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:-translate-y-1 transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain"
      />

      <h3 className="text-lg font-bold mt-3">
        {product.title}
      </h3>

      <p className="text-blue-600 font-bold mt-2">
        ${product.price}
      </p>

      <p className="text-gray-600 mt-1">
        Rating: ⭐ {product.rating}
      </p>

      <button
        onClick={() => onViewDetails(product)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-blue-700"
      >
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
