import React, { useContext, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);

  const navigate = useNavigate();
  const { setShowSearch, getCartCount, token, setToken } =
    useContext(ShopContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setLogoutModal(false);
    navigate("/login/1", { replace: true });
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* LOGO */}
          <img
            src={assets.logo}
            onClick={() => navigate("/")}
            className="w-32 cursor-pointer"
            alt="Logo"
          />

          {/* DESKTOP LINKS */}
          <nav className="hidden md:flex gap-8 text-sm tracking-wide">
            {["/", "/collection", "/about", "/contact"].map((path) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `relative pb-1 transition ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-gray-600 hover:text-black"
                  }`
                }
              >
                {path === "/" ? "HOME" : path.slice(1).toUpperCase()}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all ${
                    window.location.pathname === path
                      ? "w-full"
                      : "w-0"
                  }`}
                />
              </NavLink>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-6">
            {/* SEARCH */}
            <img
              src={assets.search_icon}
              className="w-5 cursor-pointer opacity-70 hover:opacity-100"
              onClick={() => setShowSearch(true)}
              alt=""
            />

            {/* PROFILE */}
            <div className="relative group hidden md:block">
              <img
                src={assets.profile_icon}
                className="w-5 cursor-pointer opacity-70 hover:opacity-100"
                onClick={() => !token && navigate("/login/1")}
                alt=""
              />

              {token && (
                <div className="absolute right-0 top-8 w-40 bg-white shadow-lg rounded-lg p-3 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition">
                  <p className="text-sm py-2 hover:text-black cursor-pointer">
                    Profile
                  </p>
                  <p
                    onClick={() => navigate("/orders")}
                    className="text-sm py-2 hover:text-black cursor-pointer"
                  >
                    My Orders
                  </p>
                  <p
                    onClick={() => setLogoutModal(true)}
                    className="text-sm py-2 text-red-600 hover:text-red-700 cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              )}
            </div>

            {/* CART */}
            <Link to="/cart" className="relative">
              <img
                src={assets.cart_icon}
                className="w-5 cursor-pointer opacity-70 hover:opacity-100"
                alt=""
              />
              <span className="absolute -right-2 -bottom-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {getCartCount()}
              </span>
            </Link>

            {/* MOBILE MENU ICON */}
            <img
              src={assets.menu_icon}
              onClick={() => setMobileOpen(true)}
              className="w-5 cursor-pointer md:hidden"
              alt=""
            />
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h3 className="font-semibold text-lg">Menu</h3>
          <button onClick={() => setMobileOpen(false)}>✕</button>
        </div>

        <nav className="flex flex-col gap-3 px-6 py-6 text-sm uppercase font-medium">
          {[
            { path: "/", label: "Home" },
            { path: "/collection", label: "Collection" },
            { path: "/about", label: "About" },
            { path: "/contact", label: "Contact" },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="border-t my-4" />

          {token ? (
            <>
              <NavLink
                to="/orders"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                My Orders
              </NavLink>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setLogoutModal(true);
                }}
                className="px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login/0"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                Register
              </NavLink>
              <NavLink
                to="/login/1"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                Login
              </NavLink>
            </>
          )}
        </nav>
      </div>

      {/* ================= LOGOUT MODAL ================= */}
      {logoutModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] max-w-sm">
            <h3 className="text-lg font-semibold mb-2">Logout?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to logout?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setLogoutModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
