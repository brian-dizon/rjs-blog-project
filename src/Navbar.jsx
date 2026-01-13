import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="nav-glass sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold tracking-tight text-indigo-600">
              Konoha Blog
            </NavLink>
          </div>

          <div className="hidden sm:flex space-x-8 items-center">
            <NavLink to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
              Home
            </NavLink>
            <NavLink to="/create" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-sm">
              Create Blog
            </NavLink>
          </div>

          <div className="sm:hidden flex items-center">
            <button className="text-gray-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
