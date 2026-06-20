import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../context/Context.jsx";

const Navbar = () => {
  const { searchParams, setSearchParams, handleSubmit } =
    useContext(GlobalContext);

  return (
    <div className="w-full h-16 bg-[#8B4513] text-white flex items-center justify-between px-8 shadow-md py-3">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">
        <NavLink
          to="/"
          className="transition-colors duration-200 hover:text-amber-200"
        >
          Food Recipe
        </NavLink>
      </h1>

      <div className="flex items-center gap-8">
        {/* Search */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <input
            type="text"
            name="search"
            value={searchParams}
            onChange={(e) => setSearchParams(e.target.value)}
            placeholder="Search recipes..."
            className="w-72 px-4 py-2 rounded-full bg-white text-gray-700 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-300 shadow-sm"
          />
        </form>

        {/* Links */}
        <ul className="flex items-center gap-8">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition-colors duration-200 ${
                  isActive ? "text-amber-200" : "hover:text-amber-200"
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/favourites"
              className={({ isActive }) =>
                `font-medium transition-colors duration-200 ${
                  isActive ? "text-amber-200" : "hover:text-amber-200"
                }`
              }
            >
              Favourites
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
