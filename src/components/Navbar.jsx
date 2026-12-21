
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          My Products Store
        </h1>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>

          <Link to="/add-item" className="hover:text-yellow-300">
            Add Product
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
