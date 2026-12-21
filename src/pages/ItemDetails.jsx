
import { useParams, Link } from "react-router-dom";

function ItemDetails({ products }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold">
          Product not found
        </h2>
        <Link to="/" className="text-blue-600 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md mt-8">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-64 h-64 object-contain mx-auto"
      />

      <h2 className="text-2xl font-bold mt-4">
        {product.title}
      </h2>

      <p className="mt-3">{product.description}</p>

      <p className="text-blue-600 font-bold mt-3">
        Price: ${product.price}
      </p>

      <p className="mt-2">
        Rating: ⭐ {product.rating}
      </p>

      <p className="mt-2">
        Category: {product.category}
      </p>

      <Link
        to="/"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg mt-5"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default ItemDetails;
