import React, { useState } from "react";
import { useCart } from "../context/useCart";
import {
  FaSearch,
  FaFilter,
  FaShoppingCart,
  FaStar,
  FaLeaf,
  FaTag,
  FaFire,
  FaBolt,
  FaTruck,
  FaHeart,
  FaTimes,
  FaDrumstickBite,
  FaFish,
  FaBacon,
  FaHamburger,
  FaWeight,
  FaPercentage,
  FaCheck,
  FaClock,
  FaTemperatureHigh,
  FaShieldAlt,
  FaInfoCircle,
} from "react-icons/fa";

const MeatAndPoultryPage = () => {
  // Meat & Poultry categories
  const meatCategories = [
    { id: "all", name: "All Meat", icon: <FaDrumstickBite />, count: 20 },
    { id: "chicken", name: "Chicken", icon: <FaDrumstickBite />, count: 8 },
    { id: "beef", name: "Beef", icon: <FaHamburger />, count: 5 },
    { id: "seafood", name: "Seafood", icon: <FaFish />, count: 4 },
    { id: "pork", name: "Pork", icon: <FaBacon />, count: 3 },
  ];

  // 20 Meat & Poultry items with proper images
  const meatProducts = [
    {
      id: 1,
      name: "Chicken Breast (Boneless)",
      category: "chicken",
      price: 550,
      originalPrice: 600,
      rating: 4.7,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1587590227264-86ac6c40eef3?w=400&h=300&fit=crop&crop=center",
      brand: "Fresh Farms",
      discount: 8,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      weight: "1 kg",
      protein: "31g/100g",
      fat: "3.6g/100g",
      cookingTime: "15-20 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description:
        "Premium boneless chicken breast, perfect for grilling and salads.",
    },
    {
      id: 2,
      name: "Chicken Thighs (Skinless)",
      category: "chicken",
      price: 420,
      originalPrice: 480,
      rating: 4.5,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1604503468506-9c2465b3e62d?w=400&h=300&fit=crop&crop=center",
      brand: "Poultry King",
      discount: 12,
      inStock: true,
      isOrganic: false,
      weight: "1 kg",
      protein: "26g/100g",
      fat: "10g/100g",
      cookingTime: "20-25 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description:
        "Juicy skinless chicken thighs, great for curries and baking.",
    },
    {
      id: 3,
      name: "Whole Chicken",
      category: "chicken",
      price: 850,
      originalPrice: 950,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop&crop=center",
      brand: "Farm Fresh",
      discount: 11,
      inStock: true,
      isOrganic: true,
      weight: "1.5 kg",
      protein: "27g/100g",
      fat: "14g/100g",
      cookingTime: "60-75 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Whole farm-raised chicken, ideal for roasting and biryani.",
    },
    {
      id: 4,
      name: "Chicken Wings",
      category: "chicken",
      price: 380,
      originalPrice: 430,
      rating: 4.4,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&h=300&fit=crop&crop=center",
      brand: "Wing Masters",
      discount: 12,
      inStock: true,
      isOrganic: false,
      weight: "1 kg",
      protein: "30g/100g",
      fat: "20g/100g",
      cookingTime: "25-30 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Party-sized chicken wings, perfect for BBQ and frying.",
    },
    {
      id: 5,
      name: "Chicken Mince",
      category: "chicken",
      price: 320,
      originalPrice: 350,
      rating: 4.3,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1604503468506-9c2465b3e62d?w=400&h=300&fit=crop&crop=center",
      brand: "Lean Meats",
      discount: 9,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "27g/100g",
      fat: "8g/100g",
      cookingTime: "10-15 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Freshly ground chicken mince for kebabs and patties.",
    },
    {
      id: 6,
      name: "Chicken Liver",
      category: "chicken",
      price: 180,
      originalPrice: 200,
      rating: 4.2,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop&crop=center",
      brand: "Organic Valley",
      discount: 10,
      inStock: true,
      isOrganic: true,
      weight: "500g",
      protein: "25g/100g",
      fat: "4g/100g",
      cookingTime: "8-12 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Nutrient-rich chicken liver, excellent for stir-fries.",
    },
    {
      id: 7,
      name: "Chicken Drumsticks",
      category: "chicken",
      price: 350,
      originalPrice: 400,
      rating: 4.5,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&h=300&fit=crop&crop=center",
      brand: "Fresh Farms",
      discount: 12,
      inStock: true,
      isOrganic: false,
      weight: "1 kg",
      protein: "28g/100g",
      fat: "12g/100g",
      cookingTime: "30-35 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Juicy chicken drumsticks, perfect for baking and frying.",
    },
    {
      id: 8,
      name: "Corn Fed Chicken",
      category: "chicken",
      price: 950,
      originalPrice: 1100,
      rating: 4.8,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop&crop=center",
      brand: "Premium Poultry",
      discount: 14,
      inStock: true,
      isOrganic: true,
      weight: "1.5 kg",
      protein: "29g/100g",
      fat: "7g/100g",
      cookingTime: "70-85 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Premium corn-fed chicken, tender and flavorful.",
    },
    {
      id: 9,
      name: "Beef Steak (Ribeye)",
      category: "beef",
      price: 1200,
      originalPrice: 1350,
      rating: 4.9,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
      brand: "Premium Beef",
      discount: 11,
      inStock: true,
      isOrganic: true,
      weight: "500g",
      protein: "26g/100g",
      fat: "15g/100g",
      cookingTime: "8-10 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Premium ribeye steak, marbled for perfect flavor.",
    },
    {
      id: 10,
      name: "Beef Mince",
      category: "beef",
      price: 480,
      originalPrice: 550,
      rating: 4.6,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1529198792424-6b0b7e8e6e0d?w=400&h=300&fit=crop&crop=center",
      brand: "Lean Meats",
      discount: 13,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "26g/100g",
      fat: "15g/100g",
      cookingTime: "12-15 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Fresh beef mince for burgers, meatballs and more.",
    },
    {
      id: 11,
      name: "Beef Cubes",
      category: "beef",
      price: 520,
      originalPrice: 580,
      rating: 4.4,
      reviews: 112,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
      brand: "Butcher's Choice",
      discount: 10,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "25g/100g",
      fat: "12g/100g",
      cookingTime: "45-60 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Tender beef cubes perfect for stews and curries.",
    },
    {
      id: 12,
      name: "Beef Ribs",
      category: "beef",
      price: 680,
      originalPrice: 750,
      rating: 4.7,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
      brand: "BBQ Masters",
      discount: 9,
      inStock: true,
      isOrganic: false,
      weight: "1 kg",
      protein: "22g/100g",
      fat: "18g/100g",
      cookingTime: "90-120 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Meaty beef ribs for slow cooking and BBQ.",
    },
    {
      id: 13,
      name: "Beef Liver",
      category: "beef",
      price: 320,
      originalPrice: 380,
      rating: 4.3,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop&crop=center",
      brand: "Organic Valley",
      discount: 16,
      inStock: true,
      isOrganic: true,
      weight: "500g",
      protein: "20g/100g",
      fat: "3g/100g",
      cookingTime: "10-15 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Nutrient-packed beef liver, great for traditional dishes.",
    },
    {
      id: 14,
      name: "Fresh Salmon Fillet",
      category: "seafood",
      price: 950,
      originalPrice: 1100,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop&crop=center",
      brand: "Ocean Fresh",
      discount: 14,
      inStock: true,
      isOrganic: true,
      weight: "500g",
      protein: "22g/100g",
      fat: "13g/100g",
      cookingTime: "12-15 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Fresh Atlantic salmon fillet, rich in Omega-3.",
    },
    {
      id: 15,
      name: "Fresh Shrimp (Peeled)",
      category: "seafood",
      price: 850,
      originalPrice: 950,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=400&h=300&fit=crop&crop=center",
      brand: "Sea Delight",
      discount: 11,
      inStock: true,
      isOrganic: true,
      weight: "500g",
      protein: "24g/100g",
      fat: "1g/100g",
      cookingTime: "5-8 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Fresh peeled shrimp, ready to cook in minutes.",
    },
    {
      id: 16,
      name: "Tilapia Fish",
      category: "seafood",
      price: 420,
      originalPrice: 480,
      rating: 4.5,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1574781330855-d0db8cb6c66a?w=400&h=300&fit=crop&crop=center",
      brand: "Fresh Catch",
      discount: 12,
      inStock: true,
      isOrganic: false,
      weight: "1 kg",
      protein: "26g/100g",
      fat: "2g/100g",
      cookingTime: "15-20 mins",
      storage: "0-4°C",
      halal: true,
      fresh: true,
      description: "Fresh tilapia fish, mild flavor and versatile.",
    },
    {
      id: 17,
      name: "Prawns (Jumbo)",
      category: "seafood",
      price: 1200,
      originalPrice: 1400,
      rating: 4.9,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=400&h=300&fit=crop&crop=center",
      brand: "Ocean King",
      discount: 14,
      inStock: true,
      isOrganic: true,
      weight: "1 kg",
      protein: "20g/100g",
      fat: "1.5g/100g",
      cookingTime: "8-10 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Jumbo prawns, perfect for special occasions.",
    },
    {
      id: 18,
      name: "Pork Chops",
      category: "pork",
      price: 550,
      originalPrice: 650,
      rating: 4.6,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=400&h=300&fit=crop&crop=center",
      brand: "Pork Palace",
      discount: 15,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "27g/100g",
      fat: "14g/100g",
      cookingTime: "12-15 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Tender pork chops, great for grilling and pan-frying.",
    },
    {
      id: 19,
      name: "Pork Mince",
      category: "pork",
      price: 380,
      originalPrice: 420,
      rating: 4.4,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=400&h=300&fit=crop&crop=center",
      brand: "Butcher's Choice",
      discount: 10,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "17g/100g",
      fat: "20g/100g",
      cookingTime: "10-12 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Fresh pork mince for sausages and meatballs.",
    },
    {
      id: 20,
      name: "Bacon Strips",
      category: "pork",
      price: 450,
      originalPrice: 500,
      rating: 4.7,
      reviews: 245,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc353d2af?w=400&h=300&fit=crop&crop=center",
      brand: "Smoky Delight",
      discount: 10,
      inStock: true,
      isOrganic: false,
      weight: "500g",
      protein: "37g/100g",
      fat: "42g/100g",
      cookingTime: "5-7 mins",
      storage: "0-4°C",
      halal: false,
      fresh: true,
      description: "Smoked bacon strips, perfect for breakfast.",
    },
  ];

  // State management
  const { cart, addToCart: contextAddToCart } = useCart();
  // products alias for filters/pagination
  const products = meatProducts;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showOrganicOnly, setShowOrganicOnly] = useState(false);
  const [showHalalOnly, setShowHalalOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1500]);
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
    const matchesOrganic = !showOrganicOnly || product.isOrganic;
    const matchesHalal = !showHalalOnly || product.halal;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return (
      matchesSearch &&
      matchesCategory &&
      matchesOrganic &&
      matchesHalal &&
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
      case "protein":
        return parseFloat(b.protein) - parseFloat(a.protein);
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
      [productId]: Math.max(0.5, (prev[productId] || 1) + change),
    }));
  };

  // Add to cart using global context with unique ids
  // Add to cart using global context with unique ids
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    const productToAdd = {
      ...product,
      id: `${product.category}-${product.id}`,
      _id: `${product.category}-${product.id}`,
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

  // Calculate stats - used in header display
  const _totalProducts = products.length;
  const _averageRating = (
    products.reduce((sum, p) => sum + p.rating, 0) / products.length
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-linear-to-b from-red-50 to-white">
      {/* Hero Header */}
      {/* <div className="bg-linear-to-r from-red-700 to-orange-600 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 flex items-center justify-center md:justify-start gap-3">
                <FaDrumstickBite className="text-5xl" />
                <span>Fresh Meat & Poultry</span>
              </h1>
              <p className="text-red-100 text-lg">
                Premium quality meat, delivered fresh to your doorstep
              </p>
            </div>
            <div className="mt-6 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{_totalProducts}</div>
                <div className="text-sm">Premium Cuts</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">
                  {_averageRating}
                  <FaStar className="inline ml-1 text-yellow-300" />
                </div>
                <div className="text-sm">Avg Rating</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">Fresh Supply</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">HALAL</div>
                <div className="text-sm">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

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
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-red-700">
                <FaFilter /> Meat Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">Meat Types</h4>
                <div className="space-y-2">
                  {meatCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-red-100 text-red-700 border-l-4 border-red-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-red-600">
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
                    max="1500"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-red-600"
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
                    checked={showOrganicOnly}
                    onChange={(e) => setShowOrganicOnly(e.target.checked)}
                    className="w-5 h-5 text-green-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaLeaf className="text-green-500" /> Organic Meat Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showHalalOnly}
                    onChange={(e) => setShowHalalOnly(e.target.checked)}
                    className="w-5 h-5 text-green-600 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaShieldAlt className="text-green-600" /> Halal Certified
                    Only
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
                  setShowOrganicOnly(false);
                  setShowHalalOnly(false);
                  setPriceRange([0, 1500]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Meat Tips */}
            <div className="mt-6 bg-linear-to-r from-red-50 to-orange-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-red-700 flex items-center gap-2">
                <FaInfoCircle /> Meat Handling Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaTemperatureHigh className="text-red-500 mt-1" />
                  <span>Store at 0-4°C immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaClock className="text-red-500 mt-1" />
                  <span>Consume within 2-3 days of purchase</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-red-500 mt-1" />
                  <span>Always cook thoroughly</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaWeight className="text-red-500 mt-1" />
                  <span>Handle raw meat separately</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-700">
                  <FaShoppingCart /> Your Meat Cart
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
                    <span className="text-red-600">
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
                    className="w-full mt-3 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold"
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
                    placeholder="Search for chicken, beef, fish, pork..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-red-500"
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
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort by: Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="discount">Best Discount</option>
                    <option value="protein">High Protein</option>
                  </select>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    {filteredProducts.length}
                  </span>{" "}
                  meat items found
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
                    {filteredProducts.filter((p) => p.isOrganic).length}
                  </span>{" "}
                  organic items
                </div>
                <div className="flex items-center gap-2">
                  <FaShieldAlt className="text-green-600" />
                  <span className="font-semibold">
                    {filteredProducts.filter((p) => p.halal).length}
                  </span>{" "}
                  halal certified
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <MeatProductCard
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-red-100"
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
                            ? "bg-red-600 text-white"
                            : "bg-gray-100 hover:bg-red-100"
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-red-100"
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
                  <FaDrumstickBite className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No meat products found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setShowOrganicOnly(false);
                    setShowHalalOnly(false);
                    setPriceRange([0, 1500]);
                  }}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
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
        <MeatProductModal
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
      <div className="bg-linear-to-r from-red-50 to-orange-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₨ 1500 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaShieldAlt className="inline mr-2" />
                Quality Guarantee
              </div>
              <div className="text-gray-600 mt-2">
                100% fresh, hygienically processed meat
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                <FaBolt className="inline mr-2" />
                Fast Delivery
              </div>
              <div className="text-gray-600 mt-2">
                Delivered within 2-4 hours of order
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

// Meat Product Card Component
const MeatProductCard = ({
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
      {product.isOrganic && (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaLeaf /> Organic
        </div>
      )}
      {product.halal && (
        <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaShieldAlt /> HALAL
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
        <div className="text-sm font-semibold text-red-600 flex items-center gap-1">
          <FaWeight /> {product.weight}
        </div>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-red-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

      {/* Nutrition Info */}
      <div className="flex items-center justify-between mb-3 text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Protein:</span>
          <span className="text-green-600">{product.protein}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Fat:</span>
          <span className="text-orange-600">{product.fat}</span>
        </div>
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
        <div className="flex items-center gap-1 ml-auto text-sm text-gray-500">
          <FaClock /> {product.cookingTime}
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold text-red-600">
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
              handleQuantityChange(product.id, -0.5);
            }}
            className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
            disabled={(quantities[product.id] || 1) <= 0.5}
          >
            -
          </button>
          <span className="font-semibold w-8 text-center">
            {quantities[product.id] || 1} kg
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleQuantityChange(product.id, 0.5);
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
              ? "bg-red-600 hover:bg-red-700 text-white"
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

// Meat Product Modal Component
const MeatProductModal = ({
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
              {product.isOrganic && (
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaLeaf /> Organic
                </span>
              )}
              {product.halal && (
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaShieldAlt /> HALAL Certified
                </span>
              )}
              {product.discount > 0 && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                  {product.discount}% OFF
                </span>
              )}
              {product.fresh && (
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaCheck /> Fresh Today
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

            {/* Nutrition Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-lg mb-3 text-gray-700">
                Nutrition Facts
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Protein:</span>
                  <span className="font-semibold text-green-600">
                    {product.protein}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fat:</span>
                  <span className="font-semibold text-orange-600">
                    {product.fat}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-semibold text-red-600">
                    {product.weight}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cooking Time:</span>
                  <span className="font-semibold text-blue-600">
                    {product.cookingTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-red-600">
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
                  <FaTruck /> Free delivery on orders over ₨ 1500
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt /> Delivered within 2-4 hours
                </div>
                <div className="flex items-center gap-2">
                  <FaTemperatureHigh /> Store at: {product.storage}
                </div>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(product.id, -0.5)}
                  className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                  disabled={(quantities[product.id] || 1) <= 0.5}
                >
                  -
                </button>
                <span className="font-semibold text-xl w-12 text-center">
                  {quantities[product.id] || 1} kg
                </span>
                <button
                  onClick={() => handleQuantityChange(product.id, 0.5)}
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
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-semibold text-lg"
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
                <li>• Storage: {product.storage}</li>
                <li>• Halal Certified: {product.halal ? "Yes" : "No"}</li>
                <li>• Organic: {product.isOrganic ? "Yes" : "No"}</li>
                <li>• Fresh: Delivered same day</li>
                <li>• Return Policy: 24-hour freshness guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default MeatAndPoultryPage;
