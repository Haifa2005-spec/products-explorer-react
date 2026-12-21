
import ProductList from "../components/ProductList";

function Home({ products, onViewDetails }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Explore Our Products
      </h2>

      <ProductList
        products={products}
        onViewDetails={onViewDetails}
      />
    </div>
  );
}

export default Home;
