import React, { useState } from "react";
import { useCart } from "../context/useCart";
import { useSearch } from "../context/SearchContext";
import {
  FaSearch,
  FaFilter,
  FaShoppingCart,
  FaStar,
  FaLeaf,
  FaAppleAlt,
  FaCarrot,
  FaTruck,
  FaSyncAlt,
  FaSeedling,
  FaShoppingBasket,
} from "react-icons/fa";

const FruitsVegetablesPage = () => {
  // Initial products data with Unsplash image URLs
  const initialProducts = [
    // Fruits
    {
      id: 1,
      name: "Fresh Apples",
      category: "fruit",
      price: 299,
      originalPrice: 349,
      rating: 4.5,
      reviews: 128,
      image:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
      description: "Fresh, crisp and sweet Kashmiri apples",
      inStock: true,
      isOrganic: true,
      discount: 15,
    },
    {
      id: 2,
      name: "Bananas",
      category: "fruit",
      price: 89,
      originalPrice: 99,
      rating: 4.2,
      reviews: 95,
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
      description: "Premium quality ripe bananas",
      inStock: true,
      isOrganic: false,
      discount: 10,
    },
    {
      id: 3,
      name: "Sweet Mangoes",
      category: "fruit",
      price: 599,
      originalPrice: 699,
      rating: 4.8,
      reviews: 210,
      image:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop",
      description: "Seasonal Alphonso mangoes",
      inStock: true,
      isOrganic: true,
      discount: 14,
    },
    {
      id: 4,
      name: "Fresh Oranges",
      category: "fruit",
      price: 199,
      originalPrice: 249,
      rating: 4.3,
      reviews: 87,
      image:
        "https://images.unsplash.com/photo-1547514701-42782101795e?w-400&h-300&fit=crop",
      description: "Juicy and vitamin-rich oranges",
      inStock: true,
      isOrganic: false,
      discount: 20,
    },
    {
      id: 5,
      name: "Fresh Grapes",
      category: "fruit",
      price: 249,
      originalPrice: 299,
      rating: 4.4,
      reviews: 63,
      image:
        "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop",
      description: "Seedless black grapes",
      inStock: true,
      isOrganic: true,
      discount: 17,
    },
    // Vegetables
    {
      id: 6,
      name: "Fresh Tomatoes",
      category: "vegetable",
      price: 49,
      originalPrice: 59,
      rating: 4.1,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop",
      description: "Farm fresh organic tomatoes",
      inStock: true,
      isOrganic: true,
      discount: 17,
    },
    {
      id: 7,
      name: "Fresh Potatoes",
      category: "vegetable",
      price: 39,
      originalPrice: 45,
      rating: 4.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
      description: "Premium quality potatoes",
      inStock: true,
      isOrganic: false,
      discount: 13,
    },
    {
      id: 8,
      name: "Fresh Onions",
      category: "vegetable",
      price: 59,
      originalPrice: 69,
      rating: 4.2,
      reviews: 74,
      image:
        "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&h=300&fit=crop",
      description: "Fresh red onions",
      inStock: true,
      isOrganic: false,
      discount: 14,
    },
    {
      id: 9,
      name: "Fresh Carrots",
      category: "vegetable",
      price: 79,
      originalPrice: 89,
      rating: 4.5,
      reviews: 102,
      image:
        "https://images.unsplash.com/photo-1598170845058-78131a90f4bf?w=400&h=300&fit=crop",
      description: "Sweet and crunchy carrots",
      inStock: true,
      isOrganic: true,
      discount: 11,
    },
    {
      id: 10,
      name: "Fresh Spinach",
      category: "vegetable",
      price: 99,
      originalPrice: 119,
      rating: 4.6,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1540420828642-fca2c5c18abb?w=400&h=300&fit=crop",
      description: "Organic green spinach",
      inStock: true,
      isOrganic: true,
      discount: 17,
    },
  ];

  // State management
  const [products] = useState(initialProducts);
  const { searchQuery, setSearchQuery } = useSearch();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showOrganicOnly, setShowOrganicOnly] = useState(false);
  const [quantities, setQuantities] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Use shared cart context
  const { addToCart: contextAddToCart } = useCart();

  // Ensure unique ids across pages by prefixing with category
  const safeAddToCart = (product, qty = 1) => {
    const productToAdd = {
      ...product,
      id: `${product.category}-${product.id}`,
      _id: `${product.category}-${product.id}`,
    };
    contextAddToCart(productToAdd, qty);
  };
  // Filter products based on search, category, and organic filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesOrganic = !showOrganicOnly || product.isOrganic;
    return matchesSearch && matchesCategory && matchesOrganic;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "discount":
        return b.discount - a.discount;
      default:
        return a.id - b.id;
    }
  });

  // Handle quantity changes
  const handleQuantityChange = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }));
  };

  // Note: cart state and helpers come from CartContext

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-green-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 flex items-center justify-center gap-3">
            <FaAppleAlt className="text-3xl" />
            Fresh Fruits & Vegetables
            <FaCarrot className="text-3xl" />
          </h1>
          <p className="text-center text-green-100">
            Farm-fresh produce delivered to your doorstep
          </p>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg z-10"
              >
                ✕
              </button>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                <div className="flex items-center gap-2">
                  {selectedProduct.isOrganic && (
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <FaLeaf /> Organic
                    </span>
                  )}
                  {selectedProduct.discount > 0 && (
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                      {selectedProduct.discount}% OFF
                    </span>
                  )}
                </div>
              </div>

              <p className="text-gray-600 mb-4">
                {selectedProduct.description}
              </p>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < Math.floor(selectedProduct.rating)
                          ? "fill-current"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-green-600">
                  ₨ {selectedProduct.price}
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-gray-400 line-through text-lg">
                    ₨ {selectedProduct.originalPrice}
                  </span>
                )}
                <span className="text-green-500 font-semibold">
                  Save ₨ {selectedProduct.originalPrice - selectedProduct.price}
                </span>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(selectedProduct.id, -1)}
                    className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                    disabled={(quantities[selectedProduct.id] || 1) <= 1}
                  >
                    -
                  </button>
                  <span className="font-semibold text-lg w-8 text-center">
                    {quantities[selectedProduct.id] || 1}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(selectedProduct.id, 1)}
                    className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => {
                    safeAddToCart(
                      selectedProduct,
                      quantities[selectedProduct.id] || 1
                    );
                    setSelectedProduct(null);
                  }}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold"
                >
                  Add to Cart - ₨{" "}
                  {(
                    selectedProduct.price *
                    (quantities[selectedProduct.id] || 1)
                  ).toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter Section */}
        <div className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Search Bar */}
            {/* Note: search input removed here — use navbar search instead */}

            {/* Category Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-lg ${
                  selectedCategory === "all"
                    ? "bg-green-500 text-white"
                    : "bg-green-100 text-green-700"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory("fruit")}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                  selectedCategory === "fruit"
                    ? "bg-orange-500 text-white"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                <FaAppleAlt /> Fruits
              </button>
              <button
                onClick={() => setSelectedCategory("vegetable")}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                  selectedCategory === "vegetable"
                    ? "bg-green-500 text-white"
                    : "bg-green-100 text-green-700"
                }`}
              >
                <FaCarrot /> Vegetables
              </button>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="flex flex-wrap gap-4 mt-4 items-center">
            <div className="flex items-center gap-2">
              <FaFilter className="text-green-500" />
              <span className="text-gray-600">Sort by:</span>
              <select
                className="border rounded-lg px-3 py-2"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Best Discount</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOrganicOnly}
                onChange={(e) => setShowOrganicOnly(e.target.checked)}
                className="w-5 h-5 text-green-500 rounded"
              />
              <span className="flex items-center gap-1">
                <FaLeaf className="text-green-500" /> Organic Only
              </span>
            </label>
          </div>
        </div>

        {/* Cart summary removed from page — cart is visible in Navbar only */}

        {/* Products Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            {selectedCategory === "all"
              ? "All Products"
              : selectedCategory === "fruit"
              ? "Fresh Fruits"
              : "Fresh Vegetables"}
            <span className="ml-2 text-green-600">
              ({sortedProducts.length})
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {sortedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                    {product.discount}% OFF
                  </div>
                )}

                {/* Organic Badge */}
                {product.isOrganic && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10 flex items-center gap-1">
                    <FaLeaf /> Organic
                  </div>
                )}

                {/* Product Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-800">
                      {product.name}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        product.inStock
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={
                            i < Math.floor(product.rating)
                              ? "fill-current"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 text-sm">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-green-600">
                      ₨ {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through">
                        ₨ {product.originalPrice}
                      </span>
                    )}
                    <span className="text-green-500 font-semibold text-sm ml-auto">
                      Save ₨ {product.originalPrice - product.price}
                    </span>
                  </div>

                  {/* Quantity Selector and Add to Cart */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuantityChange(product.id, -1);
                        }}
                        className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                        disabled={(quantities[product.id] || 1) <= 1}
                      >
                        -
                      </button>
                      <span className="font-semibold w-6 text-center">
                        {quantities[product.id] || 1}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuantityChange(product.id, 1);
                        }}
                        className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        safeAddToCart(product, quantities[product.id] || 1);
                      }}
                      disabled={!product.inStock}
                      className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors ${
                        product.inStock
                          ? "bg-green-500 hover:bg-green-600 text-white"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      <FaShoppingCart />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="flex justify-center mb-4">
              <FaShoppingBasket className="text-6xl text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setShowOrganicOnly(false);
              }}
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Checkout button removed from this page — use Cart page */}
      </div>

      {/* Categories Summary */}
      <div className="bg-green-50 py-8">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">
            Our Fresh Categories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <FaAppleAlt className="text-3xl text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800">
                    Fresh Fruits
                  </h4>
                  <p className="text-gray-600">
                    Seasonal fruits from local farms
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">
                  Apples
                </span>
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">
                  Bananas
                </span>
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">
                  Mangoes
                </span>
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">
                  Oranges
                </span>
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">
                  Grapes
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <FaCarrot className="text-3xl text-green-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800">
                    Fresh Vegetables
                  </h4>
                  <p className="text-gray-600">Daily harvested vegetables</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                  Tomatoes
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                  Potatoes
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                  Onions
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                  Carrots
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                  Spinach
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-green-100 border-t border-green-200 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            <FaTruck className="inline mr-1" />{" "}
            <span className="font-semibold">Free Delivery</span> on orders over
            ₨ 1500 | <FaSyncAlt className="inline mx-1" />{" "}
            <span className="font-semibold">7-Day Return Policy</span> |{" "}
            <FaSeedling className="inline mx-1" />{" "}
            <span className="font-semibold">100% Fresh Guarantee</span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            All fruits and vegetables are sourced directly from local farms and
            delivered fresh daily.
          </p>
        </div>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default FruitsVegetablesPage;
