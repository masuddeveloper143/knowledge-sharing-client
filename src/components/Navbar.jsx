import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../providers/AuthProvider";

const Navbar = () => {
  const { user, logOutUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOutUser();

      toast.success("Logged out successfully!");

      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Logout failed.");
    }
  };

  const navLink = ({ isActive }) =>
    isActive
      ? "font-semibold text-black border-b-2 border-black pb-1"
      : "text-gray-600 hover:text-black transition";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="navbar min-h-[72px] px-0">

          {/* Logo */}
          <div className="navbar-start">

            {/* Mobile Menu */}
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow bg-base-100 rounded-box w-56"
              >
                <li>
                  <NavLink to="/" className={navLink}>
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/articles" className={navLink}>
                    All Articles
                  </NavLink>
                </li>

                {user && (
                  <>
                    <li>
                      <NavLink
                        to="/my-articles"
                        className={navLink}
                      >
                        My Articles
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        to="/post-article"
                        className={navLink}
                      >
                        Post Article
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <Link
              to="/"
              className="text-xl md:text-2xl font-bold tracking-tight"
            >
              Knowledge<span className="text-gray-500">Share</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-center hidden lg:flex">

            <ul className="flex items-center gap-7">

              <li>
                <NavLink to="/" className={navLink}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/articles" className={navLink}>
                  All Articles
                </NavLink>
              </li>

              {user && (
                <>
                  <li>
                    <NavLink
                      to="/my-articles"
                      className={navLink}
                    >
                      My Articles
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/post-article"
                      className={navLink}
                    >
                      Post Article
                    </NavLink>
                  </li>
                </>
              )}

            </ul>
          </div>

          {/* Right Side */}
          <div className="navbar-end">

            {!user ? (
              <Link
                to="/login"
                className="bg-black text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-800 transition"
              >
                Login
              </Link>
            ) : (
              <div className="dropdown dropdown-end">

                {/* Profile */}
                <div
                  tabIndex={0}
                  role="button"
                  className="flex items-center gap-2 cursor-pointer"
                >

                  <img
                    src={
                      user.photoURL ||
                      "https://i.ibb.co/2M7rtLk/user.png"
                    }
                    alt={user.displayName || "User"}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />

                  <span className="hidden md:block font-medium">
                    {user.displayName || "User"}
                  </span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>

                </div>

                {/* Dropdown */}
                <ul
                  tabIndex={0}
                  className="dropdown-content menu mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-box w-56"
                >

                  <li className="mb-2">
                    <div className="pointer-events-none">
                      <div>
                        <p className="font-semibold">
                          {user.displayName || "User"}
                        </p>

                        <p className="text-xs text-gray-500 break-all">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </li>

                  <li>
                    <Link to="/my-articles">
                      My Articles
                    </Link>
                  </li>

                  <li>
                    <Link to="/post-article">
                      Post Article
                    </Link>
                  </li>

                  <li className="mt-2">
                    <button
                      onClick={handleLogout}
                      className="text-red-600"
                    >
                      Logout
                    </button>
                  </li>

                </ul>

              </div>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;