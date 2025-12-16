import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { useCart } from "../context/useCart";
import { useSearch } from "../context/SearchContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const { cartItemsCount } = useCart();
  const { searchQuery, setSearchQuery } = useSearch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    // searchQuery is already updated via context onChange
    setIsSearchOpen(false);
  };

  const categories = [
    "Fruits & Vegetables",
    "Dairy & Eggs",
    "Meat & Poultry",
    "Bakery",
    "Beverages",
    "Snacks",
    "Household",
    "Personal Care",
  ];

  return (
    <nav className="bg-green-800 text-white shadow-lg">
      {/* Top Announcement Bar */}
      <div className="bg-yellow-400 text-green-900 py-2 text-center text-sm font-bold">
        <div className="container mx-auto px-4">
          <span className="inline-block mr-2">🎉</span>
          FREE DELIVERY on orders above $50!
          <span className="hidden md:inline"> | </span>
          <span className="block md:inline mt-1 md:mt-0 ml-0 md:ml-2">
            🕒 Store Hours: 7:00 AM - 11:00 PM Daily
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Main Navbar */}
        <div className="flex items-center justify-between py-3">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-green-700 rounded-lg"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="relative">
                <img
                  src="/shangrila-logo.png"
                  alt="Shangri-La Supermarket"
                  className="h-12 w-12 md:h-14 md:w-14 object-contain rounded-full border-2 border-white"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/56/FFFFFF/065F46?text=SL";
                  }}
                />
                <div className="absolute -bottom-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                  NEW
                </div>
              </div>
              <div className="hidden md:block">
                <h1 className="text-lg font-bold">Shangri-La Supermarket</h1>
                <p className="text-xs text-green-200">
                  Freshness Delivered Daily
                </p>
              </div>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-6">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search groceries, products..."
                  className="w-full px-4 py-2 pl-10 rounded-r-full full text-gray-800 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute left-3 top-2.5 text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="absolute right-0 top-0 bg-yellow-500 hover:bg-yellow-600 text-green-900 px-5 py-2 rounded-r-full font-semibold"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile Search Button */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="lg:hidden p-2 hover:bg-green-700 rounded-lg"
              aria-label="Search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </button>

            {/* Store Locator */}
            <Link
              to="/store-locator"
              className="hidden md:flex items-center gap-1 hover:text-yellow-300 px-3 py-2 hover:bg-green-700 rounded-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              <span className="text-sm">Stores</span>
            </Link>

            {/* Shopping Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-1 hover:text-yellow-300 px-3 py-2 hover:bg-green-700 rounded-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                />
              </svg>
              <span className="hidden md:inline">Cart</span>

              {/* Cart Badge - Only show when cart has items */}
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Authentication Section - Desktop */}
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <div className="text-right">
                  <span className="text-sm font-medium">
                    Hi,{" "}
                    {user.name ||
                      (user.email && user.email.split("@")[0]) ||
                      "User"}
                  </span>
                  <span className="text-xs text-green-200 block">
                    {user.role === "premium" ? "Premium" : "Member"}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-green-800"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-green-900 rounded-lg font-semibold"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* User Icon (Mobile) */}
            <div className="md:hidden">
              {user ? (
                <div className="flex items-center gap-2 p-2 hover:bg-green-700 rounded-lg">
                  <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center font-bold">
                    {user.name
                      ? user.name.charAt(0).toUpperCase()
                      : user.email
                      ? user.email.charAt(0).toUpperCase()
                      : "U"}
                  </div>
                </div>
              ) : (
                <Link to="/login" className="p-2 hover:bg-green-700 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="lg:hidden py-3 border-t border-green-700">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2 pl-10 rounded-full text-gray-800 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute left-3 top-2.5 text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="absolute right-0 top-0 bg-yellow-500 hover:bg-yellow-600 text-green-900 px-4 py-2 rounded-r-full"
                >
                  Go
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Categories Bar (Desktop) */}
        <div className="hidden lg:flex items-center justify-between py-2 border-t border-green-700">
          <div className="flex items-center gap-4">
            <Link
              to="/all-products"
              className="hover:text-yellow-300 font-medium px-3 py-1 rounded-lg hover:bg-green-700"
            >
              All Products
            </Link>

            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-yellow-300 font-medium px-3 py-1 rounded-lg hover:bg-green-700">
                Categories
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
              <div className="absolute hidden group-hover:block bg-white text-gray-800 rounded-lg shadow-lg mt-1 p-3 w-64 z-50">
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={`/category/${category
                        .toLowerCase()
                        .replace(/ & /g, "-")
                        .replace(/ /g, "-")}`}
                      className="p-2 hover:bg-green-50 rounded text-sm"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/deals"
              className="text-yellow-300 hover:text-yellow-400 font-bold px-3 py-1 rounded-lg hover:bg-green-700"
            >
              Today's Deals
            </Link>

            <Link
              to="/fresh"
              className="hover:text-yellow-300 font-medium px-3 py-1 rounded-lg hover:bg-green-700"
            >
              Fresh Produce
            </Link>

            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="text-red-300 hover:text-red-400 font-medium px-3 py-1 rounded-lg hover:bg-green-700"
              >
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/delivery"
              className="text-sm hover:text-yellow-300 px-3 py-1 rounded-lg hover:bg-green-700"
            >
              Delivery Info
            </Link>
            <Link
              to="/weekly-special"
              className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-4 py-1 rounded-full text-sm font-bold"
            >
              Weekly Special
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-green-900 border-t border-green-700">
          <div className="px-4 py-3">
            {/* User Info */}
            {user && (
              <div className="mb-4 pb-4 border-b border-green-700">
                <p className="font-medium">
                  Welcome,{" "}
                  {user.name ||
                    (user.email && user.email.split("@")[0]) ||
                    "User"}
                </p>
                <p className="text-sm text-green-200">
                  {user.role === "admin"
                    ? "Administrator"
                    : user.role === "premium"
                    ? "Premium Member"
                    : "Customer"}
                </p>
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    className="inline-block mt-2 px-3 py-1 bg-red-600 rounded text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}
              </div>
            )}

            {/* Main Mobile Menu Links */}
            <div className="space-y-2 mb-4">
              <Link
                to="/all-products"
                className="block py-3 px-3 hover:bg-green-700 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                All Products
              </Link>

              <div className="px-1 py-1 rounded-lg bg-green-800">
                <div className="text-sm font-medium px-3 py-2 text-green-200">
                  Categories
                </div>
                <div className="grid grid-cols-2 gap-1 px-2 pb-2">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={`/category/${category
                        .toLowerCase()
                        .replace(/ & /g, "-")
                        .replace(/ /g, "-")}`}
                      className="block py-2 px-2 hover:bg-green-700 rounded-lg text-sm text-white"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/deals"
                className="block py-3 px-3 text-yellow-300 hover:bg-green-700 rounded-lg font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Today's Deals
              </Link>

              <Link
                to="/fresh"
                className="block py-3 px-3 hover:bg-green-700 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Fresh Produce
              </Link>

              <Link
                to="/store-locator"
                className="block py-3 px-3 hover:bg-green-700 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Store Locator
              </Link>

              <Link
                to="/delivery"
                className="block py-3 px-3 hover:bg-green-700 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Delivery Info
              </Link>

              <Link
                to="/weekly-special"
                className="block py-3 px-3 bg-yellow-500 hover:bg-yellow-600 text-green-900 rounded-lg font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Weekly Special
              </Link>
            </div>

            {/* Authentication Mobile */}
            <div className="pt-4 border-t border-green-700">
              {user ? (
                <div className="space-y-2">
                  <Link
                    to="/account"
                    className="block px-4 py-2 border border-white rounded-lg text-center hover:bg-green-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 border border-white rounded-lg text-center hover:bg-white hover:text-green-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-green-900 rounded-lg text-center font-bold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
