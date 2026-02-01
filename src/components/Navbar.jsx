import { NavLink } from "react-router-dom";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <NavLink to="/" className="text-xl font-semibold text-gray-800">
        Product Store
      </NavLink>

      <div className="flex items-center gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : "text-gray-700"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/productListing"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : "text-gray-700"
          }
        >
          Listing
        </NavLink>

        <NavLink to="/cart" className="relative">
          {cartCount > 0 && (
            <span className="absolute -top-3 -right-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
          <ShoppingCartIcon className="h-7 w-7 text-gray-700 cursor-pointer" />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
