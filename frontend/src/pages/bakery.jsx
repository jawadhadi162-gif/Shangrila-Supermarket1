import React, { useState } from "react";
import { useCart } from "../context/useCart";
import {
  FaSearch,
  FaFilter,
  FaShoppingCart,
  FaStar,
  FaHeart,
  FaFire,
  FaLeaf,
  FaBreadSlice,
  FaCookie,
  FaBirthdayCake,
  FaTag,
  FaEye,
  FaTimes,
  FaCookieBite,
  FaBolt,
  FaTruck,
  FaIceCream,
  FaStore,
  FaGift,
  FaPercent,
  FaShippingFast,
  FaClock,
  FaAward,
  FaCheckCircle,
  FaWeight,
  FaInfoCircle,
  FaCheck,
  FaPercentage,
} from "react-icons/fa";

const BakeryPage = () => {
  // Bakery Categories
  const bakeryCategories = [
    { id: "all", name: "All Bakery", icon: <FaStore />, count: 33 },
    { id: "bread", name: "Fresh Bread", icon: <FaBreadSlice />, count: 8 },
    { id: "pastries", name: "Pastries", icon: <FaBreadSlice />, count: 10 },
    { id: "cakes", name: "Cakes", icon: <FaBirthdayCake />, count: 7 },
    { id: "cookies", name: "Cookies", icon: <FaCookie />, count: 5 },
    { id: "desserts", name: "Desserts", icon: <FaIceCream />, count: 3 },
  ];

  // Bakery Products (same as before)
  const bakeryProducts = [
    // Fresh Bread (8 items)
    {
      id: 1,
      name: "Artisan Sourdough Bread",
      category: "bread",
      price: 350,
      originalPrice: 400,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
      description: "Traditional sourdough bread with crispy crust",
      brand: "Artisan Bake",
      discount: 13,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "500g",
      shelfLife: "3-4 days",
      storage: "Room Temperature",
    },
    {
      id: 2,
      name: "Whole Wheat Bread",
      category: "bread",
      price: 180,
      originalPrice: 200,
      rating: 4.5,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=300&fit=crop",
      description: "Healthy whole wheat bread with grains",
      brand: "Healthy Grains",
      discount: 10,
      inStock: true,
      isFresh: true,
      weight: "400g",
      shelfLife: "4-5 days",
      storage: "Room Temperature",
    },
    {
      id: 3,
      name: "French Baguette",
      category: "bread",
      price: 120,
      originalPrice: 150,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop",
      description: "Crispy French baguette, perfect for sandwiches",
      brand: "Parisian Bake",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "250g",
      shelfLife: "1-2 days",
      storage: "Room Temperature",
    },
    {
      id: 4,
      name: "Multigrain Bread",
      category: "bread",
      price: 220,
      originalPrice: 250,
      rating: 4.4,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
      description: "Seven grain bread packed with nutrients",
      brand: "Nature's Best",
      discount: 12,
      inStock: true,
      isFresh: true,
      weight: "450g",
      shelfLife: "4-5 days",
      storage: "Room Temperature",
    },
    {
      id: 5,
      name: "Garlic Bread Loaf",
      category: "bread",
      price: 280,
      originalPrice: 320,
      rating: 4.7,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop",
      description: "Garlic infused bread with herb butter",
      brand: "Garlic Lovers",
      discount: 13,
      inStock: true,
      isFresh: true,
      weight: "300g",
      shelfLife: "2-3 days",
      storage: "Refrigerate",
    },
    {
      id: 6,
      name: "Brioche Bread",
      category: "bread",
      price: 320,
      originalPrice: 350,
      rating: 4.9,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop",
      description: "Rich and buttery French brioche",
      brand: "French Delight",
      discount: 9,
      inStock: true,
      isFresh: true,
      weight: "400g",
      shelfLife: "3-4 days",
      storage: "Room Temperature",
    },
    {
      id: 7,
      name: "Rye Bread",
      category: "bread",
      price: 190,
      originalPrice: 220,
      rating: 4.3,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=300&fit=crop",
      description: "Traditional dark rye bread",
      brand: "European Style",
      discount: 14,
      inStock: true,
      isFresh: true,
      weight: "350g",
      shelfLife: "5-6 days",
      storage: "Room Temperature",
    },
    {
      id: 8,
      name: "Ciabatta Bread",
      category: "bread",
      price: 150,
      originalPrice: 180,
      rating: 4.5,
      reviews: 92,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
      description: "Italian ciabatta with olive oil",
      brand: "Mediterranean",
      discount: 17,
      inStock: true,
      isFresh: true,
      weight: "300g",
      shelfLife: "2-3 days",
      storage: "Room Temperature",
    },

    // Pastries (10 items) - keeping only first 4 for brevity
    {
      id: 9,
      name: "Butter Croissants (4pcs)",
      category: "pastries",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop",
      description: "Flaky French butter croissants",
      brand: "Parisian Bake",
      discount: 13,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "200g",
      shelfLife: "1-2 days",
      storage: "Room Temperature",
    },
    {
      id: 10,
      name: "Chocolate Croissants",
      category: "pastries",
      price: 320,
      originalPrice: 350,
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop",
      description: "Croissants filled with Belgian chocolate",
      brand: "Choco Delight",
      discount: 9,
      inStock: true,
      isFresh: true,
      weight: "180g",
      shelfLife: "1-2 days",
      storage: "Room Temperature",
    },
    {
      id: 11,
      name: "Almond Danish",
      category: "pastries",
      price: 220,
      originalPrice: 250,
      rating: 4.7,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1558319114-7e5635c42e9d?w=400&h=300&fit=crop",
      description: "Flaky pastry with almond filling",
      brand: "Danish Delight",
      discount: 12,
      inStock: true,
      isFresh: true,
      weight: "150g",
      shelfLife: "1-2 days",
      storage: "Room Temperature",
    },
    {
      id: 12,
      name: "Fruit Danish",
      category: "pastries",
      price: 200,
      originalPrice: 230,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop",
      description: "Pastry with seasonal fruit filling",
      brand: "Fruit Fantasy",
      discount: 13,
      inStock: true,
      isFresh: true,
      weight: "140g",
      shelfLife: "1 day",
      storage: "Refrigerate",
    },

    // Cakes (7 items) - keeping only first 4 for brevity
    {
      id: 19,
      name: "Chocolate Fudge Cake",
      category: "cakes",
      price: 850,
      originalPrice: 950,
      rating: 4.9,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      description: "Rich chocolate cake with fudge frosting",
      brand: "Choco Heaven",
      discount: 11,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "1kg",
      shelfLife: "3-4 days",
      storage: "Refrigerate",
    },
    {
      id: 20,
      name: "Red Velvet Cake",
      category: "cakes",
      price: 900,
      originalPrice: 1000,
      rating: 4.8,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop",
      description: "Classic red velvet with cream cheese frosting",
      brand: "Velvet Delight",
      discount: 10,
      inStock: true,
      isFresh: true,
      weight: "1kg",
      shelfLife: "3-4 days",
      storage: "Refrigerate",
    },
    {
      id: 21,
      name: "Carrot Cake",
      category: "cakes",
      price: 750,
      originalPrice: 850,
      rating: 4.7,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      description: "Moist carrot cake with walnuts and cream cheese",
      brand: "Garden Fresh",
      discount: 12,
      inStock: true,
      isFresh: true,
      weight: "800g",
      shelfLife: "4-5 days",
      storage: "Refrigerate",
    },
    {
      id: 22,
      name: "Cheesecake",
      category: "cakes",
      price: 950,
      originalPrice: 1100,
      rating: 4.9,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
      description: "New York style cheesecake with berry compote",
      brand: "Cheese Master",
      discount: 14,
      inStock: true,
      isFresh: true,
      weight: "900g",
      shelfLife: "5-6 days",
      storage: "Refrigerate",
    },

    // Cookies (5 items) - keeping only first 3 for brevity
    {
      id: 26,
      name: "Chocolate Chip Cookies (12pcs)",
      category: "cookies",
      price: 280,
      originalPrice: 320,
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Classic cookies with chocolate chips",
      brand: "Cookie Monster",
      discount: 13,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "300g",
      shelfLife: "7-10 days",
      storage: "Airtight Container",
    },
    {
      id: 27,
      name: "Oatmeal Raisin Cookies",
      category: "cookies",
      price: 240,
      originalPrice: 280,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Healthy oatmeal cookies with raisins",
      brand: "Healthy Bites",
      discount: 14,
      inStock: true,
      isFresh: true,
      weight: "280g",
      shelfLife: "7-10 days",
      storage: "Airtight Container",
    },
    {
      id: 28,
      name: "Butter Cookies (Assorted)",
      category: "cookies",
      price: 320,
      originalPrice: 350,
      rating: 4.7,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Assorted butter cookies in decorative tin",
      brand: "Danish Butter",
      discount: 9,
      inStock: true,
      isFresh: true,
      weight: "350g",
      shelfLife: "10-14 days",
      storage: "Airtight Container",
    },

    // Desserts (3 items)
    {
      id: 31,
      name: "Tiramisu",
      category: "desserts",
      price: 380,
      originalPrice: 420,
      rating: 4.9,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
      description: "Classic Italian tiramisu dessert",
      brand: "Italian Delight",
      discount: 10,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "250g",
      shelfLife: "2-3 days",
      storage: "Refrigerate",
    },
    {
      id: 32,
      name: "Chocolate Mousse",
      category: "desserts",
      price: 320,
      originalPrice: 350,
      rating: 4.8,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      description: "Rich dark chocolate mousse",
      brand: "Choco Dream",
      discount: 9,
      inStock: true,
      isFresh: true,
      weight: "200g",
      shelfLife: "2-3 days",
      storage: "Refrigerate",
    },
    {
      id: 33,
      name: "Fruit Tart",
      category: "desserts",
      price: 350,
      originalPrice: 400,
      rating: 4.7,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
      description: "Fresh fruit tart with pastry cream",
      brand: "Fruit Fantasy",
      discount: 13,
      inStock: true,
      isFresh: true,
      weight: "220g",
      shelfLife: "1-2 days",
      storage: "Refrigerate",
    },
  ];

  // State management
  const { cart, addToCart: contextAddToCart } = useCart();
  const products = bakeryProducts;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFreshOnly, setShowFreshOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesFresh = !showFreshOnly || product.isFresh;
    const matchesFeatured = !showFeaturedOnly || product.isFeatured;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFresh &&
      matchesFeatured &&
      matchesPrice
    );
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
      case "popular":
        return b.reviews - a.reviews;
      default:
        return a.id - b.id;
    }
  });

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  // Handle quantity changes
  const handleQuantityChange = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }));
  };

  // Add to cart
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    const productToAdd = {
      ...product,
      id: `bakery-${product.id}`,
      _id: `bakery-${product.id}`,
    };
    contextAddToCart(productToAdd, quantity);

    // Show notification
    setShowCartNotification(product.name);
    setTimeout(() => setShowCartNotification(null), 3000);
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // Calculate cart total
  const cartTotal = cart.reduce((total, item) => total + item.total, 0);

  return (
    <div className="min-h-screen bg-linear-to-b from-amber-50 to-white">
      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in flex items-center gap-2">
          <FaShoppingCart /> Added {showCartNotification} to cart!
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-amber-700">
                <FaFilter /> Bakery Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">
                  Bakery Types
                </h4>
                <div className="space-y-2">
                  {bakeryCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-amber-100 text-amber-700 border-l-4 border-amber-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-amber-600">
                          {category.icon}
                        </span>
                        <span>{category.name}</span>
                      </div>
                      <span className="bg-gray-200 px-2 py-1 rounded text-sm">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">
                  Price Range
                </h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-amber-600"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₨ {priceRange[0]}</span>
                    <span>₨ {priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Special Filters */}
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFreshOnly}
                    onChange={(e) => setShowFreshOnly(e.target.checked)}
                    className="w-5 h-5 text-green-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaLeaf className="text-green-500" /> Fresh Today Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFeaturedOnly}
                    onChange={(e) => setShowFeaturedOnly(e.target.checked)}
                    className="w-5 h-5 text-orange-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaFire className="text-orange-500" /> Featured Items Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-blue-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-blue-500" /> Free Delivery
                    Available
                  </span>
                </label>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setShowFreshOnly(false);
                  setShowFeaturedOnly(false);
                  setPriceRange([0, 1000]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Bakery Tips */}
            <div className="mt-6 bg-linear-to-r from-amber-50 to-orange-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-amber-700 flex items-center gap-2">
                <FaInfoCircle /> Bakery Handling Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaClock className="text-amber-500 mt-1" />
                  <span>Best consumed within 1-2 days of purchase</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaWeight className="text-amber-500 mt-1" />
                  <span>Store bread at room temperature in paper bags</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-amber-500 mt-1" />
                  <span>Cakes and pastries should be refrigerated</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaFire className="text-amber-500 mt-1" />
                  <span>Reheat bread briefly for freshness</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-amber-700">
                  <FaShoppingCart /> Your Bakery Cart
                </h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-600">
                          {item.weight} • Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold">₨ {item.total}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-amber-600">
                      ₨ {cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      alert(
                        `Proceeding to checkout with total: ₨ ${cartTotal.toFixed(
                          2
                        )}`
                      )
                    }
                    className="w-full mt-3 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold"
                  >
                    Checkout Now
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Main Products Area */}
          <div className="lg:w-3/4">
            {/* Search and Controls */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search Bar */}
                <div className="relative flex-1 w-full">
                  <input
                    type="text"
                    placeholder="Search for bread, cakes, pastries, cookies..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-500"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>

                {/* Sort */}
                <div className="flex items-center gap-4">
                  <select
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort by: Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="discount">Best Discount</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    {filteredProducts.length}
                  </span>{" "}
                  bakery items found
                </div>
                <div className="flex items-center gap-2">
                  <FaTag className="text-orange-500" />
                  <span className="font-semibold">
                    {filteredProducts.filter((p) => p.discount > 0).length}
                  </span>{" "}
                  items on sale
                </div>
                <div className="flex items-center gap-2">
                  <FaLeaf className="text-green-500" />
                  <span className="font-semibold">
                    {filteredProducts.filter((p) => p.isFresh).length}
                  </span>{" "}
                  fresh today
                </div>
                <div className="flex items-center gap-2">
                  <FaFire className="text-orange-500" />
                  <span className="font-semibold">
                    {filteredProducts.filter((p) => p.isFeatured).length}
                  </span>{" "}
                  featured items
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <BakeryProductCard
                  key={product.id}
                  product={product}
                  quantities={quantities}
                  handleQuantityChange={handleQuantityChange}
                  addToCart={addToCart}
                  toggleWishlist={toggleWishlist}
                  wishlist={wishlist}
                  setSelectedProduct={setSelectedProduct}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-amber-100"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-4 py-2 rounded-lg ${
                          currentPage === pageNum
                            ? "bg-amber-600 text-white"
                            : "bg-gray-100 hover:bg-amber-100"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-amber-100"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">
                  <FaCookieBite className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No bakery products found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setShowFreshOnly(false);
                    setShowFeaturedOnly(false);
                    setPriceRange([0, 1000]);
                  }}
                  className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <BakeryProductModal
          product={selectedProduct}
          quantities={quantities}
          handleQuantityChange={handleQuantityChange}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Footer Info */}
      <div className="bg-linear-to-r from-amber-50 to-orange-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₨ 1000 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaCheckCircle className="inline mr-2" />
                Fresh Daily
              </div>
              <div className="text-gray-600 mt-2">
                Baked fresh every morning
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                <FaBolt className="inline mr-2" />
                Fast Delivery
              </div>
              <div className="text-gray-600 mt-2">
                Delivered within 1-2 hours of order
              </div>
            </div>
          </div>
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
      `}</style>
    </div>
  );
};

// Bakery Product Card Component
const BakeryProductCard = ({
  product,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  setSelectedProduct,
}) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group">
    {/* Badges */}
    <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
      {product.discount > 0 && (
        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {product.discount}% OFF
        </div>
      )}
      {product.isFresh && (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaLeaf /> Fresh
        </div>
      )}
      {product.isFeatured && (
        <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaFire /> Featured
        </div>
      )}
    </div>

    {/* Wishlist Button */}
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
      }}
      className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg z-10 hover:bg-gray-100"
    >
      <FaHeart
        className={
          wishlist.includes(product.id)
            ? "text-red-500 fill-current"
            : "text-gray-400"
        }
      />
    </button>

    {/* Product Image */}
    <div
      className="h-48 overflow-hidden cursor-pointer bg-gray-100"
      onClick={() => setSelectedProduct(product)}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>

    {/* Product Info */}
    <div className="p-5">
      {/* Brand & Weight */}
      <div className="flex justify-between items-center mb-1">
        <div className="text-sm text-gray-500">{product.brand}</div>
        <div className="text-sm font-semibold text-amber-600 flex items-center gap-1">
          <FaWeight /> {product.weight}
        </div>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-amber-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {product.description}
      </p>

      {/* Shelf Life */}
      <div className="flex items-center gap-1 mb-3 text-sm">
        <FaClock className="text-gray-400" />
        <span className="text-gray-600">Best within: {product.shelfLife}</span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.floor(product.rating)
                  ? "fill-current"
                  : "text-gray-300"
              }
              size={14}
            />
          ))}
        </div>
        <span className="text-sm text-gray-600">
          {product.rating} ({product.reviews})
        </span>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold text-amber-600">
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

      {/* Actions */}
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
          <span className="font-semibold w-8 text-center">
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
            addToCart(product);
          }}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors ${
            product.inStock
              ? "bg-amber-600 hover:bg-amber-700 text-white"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
          disabled={!product.inStock}
        >
          <FaShoppingCart />
          {product.inStock ? "Add" : "Out of Stock"}
        </button>
      </div>
    </div>
  </div>
);

// Bakery Product Modal Component
const BakeryProductModal = ({
  product,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  onClose,
}) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div className="relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg z-10 hover:bg-gray-100"
        >
          <FaTimes />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 md:h-96 object-cover rounded-lg"
            />
            <div className="flex flex-wrap gap-2 mt-4">
              {product.isFresh && (
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaLeaf /> Fresh Today
                </span>
              )}
              {product.discount > 0 && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                  {product.discount}% OFF
                </span>
              )}
              {product.isFeatured && (
                <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaFire /> Featured
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-4">
              <div className="text-sm text-gray-500">{product.brand}</div>
              <h2 className="text-3xl font-bold text-gray-800">
                {product.name}
              </h2>
              <p className="text-gray-600 mt-2">{product.description}</p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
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
                <span className="text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="flex items-center gap-2 text-gray-600 hover:text-red-500"
              >
                <FaHeart
                  className={
                    wishlist.includes(product.id)
                      ? "text-red-500 fill-current"
                      : ""
                  }
                />
                {wishlist.includes(product.id)
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"}
              </button>
            </div>

            {/* Product Details */}
            <div className="bg-amber-50 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-lg mb-3 text-gray-700">
                Product Details
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-semibold text-amber-600">
                    {product.weight}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shelf Life:</span>
                  <span className="font-semibold text-green-600">
                    {product.shelfLife}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Storage:</span>
                  <span className="font-semibold text-blue-600">
                    {product.storage}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-semibold text-purple-600">
                    {product.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-amber-600">
                  ₨ {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-gray-400 line-through">
                    ₨ {product.originalPrice}
                  </span>
                )}
                <span className="text-green-500 font-semibold text-lg">
                  Save ₨ {product.originalPrice - product.price}
                </span>
              </div>

              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex items-center gap-2">
                  <FaTruck /> Free delivery on orders over ₨ 1000
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt /> Delivered within 1-2 hours
                </div>
                <div className="flex items-center gap-2">
                  <FaCheckCircle /> Freshly baked daily
                </div>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(product.id, -1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                  disabled={(quantities[product.id] || 1) <= 1}
                >
                  -
                </button>
                <span className="font-semibold text-xl w-12 text-center">
                  {quantities[product.id] || 1}
                </span>
                <button
                  onClick={() => handleQuantityChange(product.id, 1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-lg font-semibold text-lg"
              >
                Add to Cart - ₨{" "}
                {(product.price * (quantities[product.id] || 1)).toFixed(2)}
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Additional Information:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Category: {product.category}</li>
                <li>• Brand: {product.brand}</li>
                <li>• Fresh Today: {product.isFresh ? "Yes" : "No"}</li>
                <li>• Featured: {product.isFeatured ? "Yes" : "No"}</li>
                <li>• In Stock: {product.inStock ? "Yes" : "No"}</li>
                <li>• Return Policy: 24-hour freshness guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default BakeryPage;
