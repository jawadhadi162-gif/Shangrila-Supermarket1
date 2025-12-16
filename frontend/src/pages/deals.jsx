import React, { useState, useEffect } from "react";
import {
  FaTag,
  FaFire,
  FaClock,
  FaShoppingCart,
  FaStar,
  FaLeaf,
  FaPercentage,
  FaHeart,
  FaTimes,
  FaArrowRight,
  FaShareAlt,
  FaBolt,
  FaTruck,
  FaCheck,
  FaWineBottle,
  FaGlassMartini,
  FaCoffee,
  FaBatteryFull,
  FaIceCream,
  FaTemperatureLow,
  FaWeight,
  FaExclamationTriangle,
} from "react-icons/fa";

const DealsPage = () => {
  // Mock data - In real app, this would come from API
  const beverageProducts = [
    // Featured deals
    {
      id: 1,
      name: "Fresh Orange Juice (1L)",
      category: "juices",
      price: 250,
      originalPrice: 300,
      rating: 4.8,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop&crop=center",
      brand: "Tropicana",
      discount: 17,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-31T23:59:59",
      volume: "1 Liter",
      calories: "45 cal/100ml",
      sugar: "8g/100ml",
      storage: "Refrigerate",
      description: "100% pure orange juice with pulp, no added sugar.",
      dealType: "flash",
    },
    {
      id: 13,
      name: "Coca-Cola (2L)",
      category: "softdrinks",
      price: 120,
      originalPrice: 150,
      rating: 4.7,
      reviews: 1234,
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=400&fit=crop&crop=center",
      brand: "Coca-Cola",
      discount: 20,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-25T23:59:59",
      volume: "2 Liter",
      calories: "42 cal/100ml",
      sugar: "10.6g/100ml",
      storage: "Room Temp",
      description: "Classic Coca-Cola, refreshing taste.",
      dealType: "best",
    },
    {
      id: 23,
      name: "Red Bull (250ml)",
      category: "energy",
      price: 180,
      originalPrice: 200,
      rating: 4.8,
      reviews: 987,
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Red Bull",
      discount: 10,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-28T23:59:59",
      volume: "250 ml",
      calories: "45 cal/100ml",
      sugar: "11g/100ml",
      storage: "Room Temp",
      description: "Gives you wings! Energy drink.",
      dealType: "flash",
    },
    {
      id: 29,
      name: "Mineral Water (6x1L)",
      category: "water",
      price: 180,
      originalPrice: 220,
      rating: 4.9,
      reviews: 1234,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center",
      brand: "Aquafina",
      discount: 18,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-20T23:59:59",
      volume: "6 x 1 Liter",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Pure mineral water, 6 pack.",
      dealType: "bundle",
    },
    {
      id: 37,
      name: "Green Tea (100 bags)",
      category: "tea",
      price: 450,
      originalPrice: 500,
      rating: 4.8,
      reviews: 765,
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Lipton",
      discount: 10,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-15T23:59:59",
      volume: "100 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Premium green tea bags, antioxidant rich.",
      dealType: "daily",
    },
    {
      id: 44,
      name: "Arabica Coffee Beans (500g)",
      category: "coffee",
      price: 950,
      originalPrice: 1100,
      rating: 4.9,
      reviews: 876,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Starbucks",
      discount: 14,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      isHotDeal: true,
      dealEnds: "2024-12-22T23:59:59",
      volume: "500 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Premium Arabica coffee beans.",
      dealType: "best",
    },
    // Additional deals
    {
      id: 3,
      name: "Mango Nectar (1L)",
      category: "juices",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop&crop=center",
      brand: "Looza",
      discount: 13,
      inStock: true,
      isOrganic: false,
      isHotDeal: true,
      dealEnds: "2024-12-18T23:59:59",
      volume: "1 Liter",
      calories: "52 cal/100ml",
      sugar: "12g/100ml",
      storage: "Room Temp",
      description: "Rich and creamy mango nectar drink.",
      dealType: "daily",
    },
    {
      id: 15,
      name: "Sprite (2L)",
      category: "softdrinks",
      price: 100,
      originalPrice: 130,
      rating: 4.5,
      reviews: 765,
      image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "Coca-Cola",
      discount: 23,
      inStock: true,
      isOrganic: false,
      isHotDeal: true,
      dealEnds: "2024-12-17T23:59:59",
      volume: "2 Liter",
      calories: "38 cal/100ml",
      sugar: "9g/100ml",
      storage: "Room Temp",
      description: "Lemon-lime soda, crisp and clear.",
      dealType: "flash",
    },
    {
      id: 24,
      name: "Monster Energy (500ml)",
      category: "energy",
      price: 220,
      originalPrice: 250,
      rating: 4.7,
      reviews: 876,
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Monster",
      discount: 12,
      inStock: true,
      isOrganic: false,
      isHotDeal: true,
      dealEnds: "2024-12-19T23:59:59",
      volume: "500 ml",
      calories: "47 cal/100ml",
      sugar: "12g/100ml",
      storage: "Room Temp",
      description: "Unleash the beast energy drink.",
      dealType: "flash",
    },
    {
      id: 33,
      name: "Coconut Water (500ml)",
      category: "water",
      price: 150,
      originalPrice: 180,
      rating: 4.7,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1560264287-9f398f3c49c3?w=400&h=400&fit=crop&crop=center",
      brand: "Vita Coco",
      discount: 17,
      inStock: true,
      isOrganic: true,
      isHotDeal: true,
      dealEnds: "2024-12-21T23:59:59",
      volume: "500 ml",
      calories: "20 cal/100ml",
      sugar: "4g/100ml",
      storage: "Refrigerate",
      description: "Natural coconut water, electrolyte rich.",
      dealType: "daily",
    },
    {
      id: 40,
      name: "Chai Tea (50 bags)",
      category: "tea",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 432,
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Taj Mahal",
      discount: 13,
      inStock: true,
      isOrganic: false,
      isHotDeal: true,
      dealEnds: "2024-12-23T23:59:59",
      volume: "50 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Authentic Indian masala chai.",
      dealType: "daily",
    },
    {
      id: 46,
      name: "French Roast Coffee (250g)",
      category: "coffee",
      price: 650,
      originalPrice: 750,
      rating: 4.8,
      reviews: 543,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Lavazza",
      discount: 13,
      inStock: true,
      isOrganic: false,
      isHotDeal: true,
      dealEnds: "2024-12-24T23:59:59",
      volume: "250 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Dark French roast ground coffee.",
      dealType: "best",
    },
  ];

  // State management
  const [deals] = useState(beverageProducts);
  const [filteredDeals, setFilteredDeals] = useState(beverageProducts);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedDealType, setSelectedDealType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("discount-high");
  const [showCartNotification, setShowCartNotification] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState({});

  // Deal types
  const dealTypes = [
    { id: "all", name: "All Deals", icon: <FaTag />, color: "text-blue-600 bg-blue-100" },
    { id: "flash", name: "Flash Deals", icon: <FaBolt />, color: "text-red-600 bg-red-100" },
    { id: "daily", name: "Daily Deals", icon: <FaClock />, color: "text-green-600 bg-green-100" },
    { id: "best", name: "Best Deals", icon: <FaFire />, color: "text-orange-600 bg-orange-100" },
    { id: "bundle", name: "Bundle Deals", icon: <FaShoppingCart />, color: "text-purple-600 bg-purple-100" },
  ];

  // Categories
  const categories = [
    { id: "all", name: "All Categories" },
    { id: "juices", name: "Juices" },
    { id: "softdrinks", name: "Soft Drinks" },
    { id: "energy", name: "Energy Drinks" },
    { id: "water", name: "Water & Soda" },
    { id: "tea", name: "Tea" },
    { id: "coffee", name: "Coffee" },
  ];

  // Calculate time remaining for each deal
  useEffect(() => {
    const calculateTimeRemaining = () => {
      const newTimeRemaining = {};
      deals.forEach((deal) => {
        if (deal.dealEnds) {
          const endTime = new Date(deal.dealEnds).getTime();
          const now = new Date().getTime();
          const difference = endTime - now;

          if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            newTimeRemaining[deal.id] = { days, hours, minutes };
          } else {
            newTimeRemaining[deal.id] = { days: 0, hours: 0, minutes: 0 };
          }
        }
      });
      setTimeRemaining(newTimeRemaining);
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [deals]);

  // Filter deals based on selected criteria
  useEffect(() => {
    let filtered = [...deals];

    // Filter by deal type
    if (selectedDealType !== "all") {
      filtered = filtered.filter((deal) => deal.dealType === selectedDealType);
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((deal) => deal.category === selectedCategory);
    }

    // Sort deals
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "discount-high":
          return b.discount - a.discount;
        case "discount-low":
          return a.discount - b.discount;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "ending-soon":
          const timeA = new Date(a.dealEnds).getTime();
          const timeB = new Date(b.dealEnds).getTime();
          return timeA - timeB;
        default:
          return b.discount - a.discount;
      }
    });

    setFilteredDeals(filtered);
  }, [selectedDealType, selectedCategory, sortBy, deals]);

  // Handle quantity changes
  const handleQuantityChange = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }));
  };

  // Add to cart functionality
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    const cartItem = {
      ...product,
      quantity,
      total: product.price * quantity,
    };

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingItemIndex >= 0) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        updatedCart[existingItemIndex].total = updatedCart[existingItemIndex].price * updatedCart[existingItemIndex].quantity;
        return updatedCart;
      }
      return [...prevCart, cartItem];
    });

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

  // Calculate stats
  const totalDeals = deals.length;
  const averageDiscount = (deals.reduce((sum, deal) => sum + deal.discount, 0) / deals.length).toFixed(1);
  const totalSavings = deals.reduce((sum, deal) => sum + (deal.originalPrice - deal.price), 0);

  // Get deal icon based on type
  const getDealIcon = (dealType) => {
    switch (dealType) {
      case "flash":
        return <FaBolt className="text-red-500" />;
      case "daily":
        return <FaClock className="text-green-500" />;
      case "best":
        return <FaFire className="text-orange-500" />;
      case "bundle":
        return <FaShoppingCart className="text-purple-500" />;
      default:
        return <FaTag className="text-blue-500" />;
    }
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    switch (category) {
      case "juices":
        return <FaGlassMartini className="text-orange-500" />;
      case "softdrinks":
        return <FaGlassMartini className="text-blue-500" />;
      case "energy":
        return <FaBatteryFull className="text-red-500" />;
      case "water":
        return <FaWineBottle className="text-blue-400" />;
      case "tea":
        return <FaCoffee className="text-green-600" />;
      case "coffee":
        return <FaCoffee className="text-brown-600" />;
      default:
        return <FaWineBottle className="text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 flex flex-col md:flex-row items-center justify-center md:justify-start gap-3">
                <FaTag className="text-5xl mb-2 md:mb-0" />
                <span>Hot Beverage Deals</span>
              </h1>
              <p className="text-orange-100 text-lg">
                Limited time offers on your favorite drinks
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{totalDeals}</div>
                <div className="text-sm">Active Deals</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{averageDiscount}%</div>
                <div className="text-sm">Avg Discount</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">₨ {totalSavings}</div>
                <div className="text-sm">Total Savings</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{dealTypes.length}</div>
                <div className="text-sm">Deal Types</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in flex items-center gap-2">
          <FaShoppingCart /> Added {showCartNotification} to cart!
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Deal Type Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Browse by Deal Type</h2>
          <div className="flex flex-wrap gap-3">
            {dealTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedDealType(type.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedDealType === type.id
                    ? `${type.color} scale-105 shadow-lg`
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type.icon}
                <span>{type.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filter and Sort Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <h3 className="font-semibold mb-3 text-gray-700">Filter by Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="lg:w-64">
              <h3 className="font-semibold mb-3 text-gray-700">Sort By</h3>
              <select
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="discount-high">Highest Discount</option>
                <option value="discount-low">Lowest Discount</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="ending-soon">Ending Soon</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{filteredDeals.length}</span>
              deals found
            </div>
            <div className="flex items-center gap-2">
              <FaTag className="text-red-500" />
              <span className="font-semibold">
                {filteredDeals.filter((d) => d.discount > 20).length}
              </span>
              20%+ off
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-orange-500" />
              <span className="font-semibold">
                {filteredDeals.filter((d) => d.dealType === "flash").length}
              </span>
              flash deals
            </div>
            <div className="flex items-center gap-2">
              <FaLeaf className="text-green-500" />
              <span className="font-semibold">
                {filteredDeals.filter((d) => d.isOrganic).length}
              </span>
              organic deals
            </div>
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDeals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              quantities={quantities}
              handleQuantityChange={handleQuantityChange}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
              timeRemaining={timeRemaining[deal.id]}
              getDealIcon={getDealIcon}
              getCategoryIcon={getCategoryIcon}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredDeals.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">
              <FaTag className="inline text-gray-400 text-8xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No deals found
            </h3>
            <p className="text-gray-500 mb-6">
              Try selecting different filters or check back later for new deals
            </p>
            <button
              onClick={() => {
                setSelectedDealType("all");
                setSelectedCategory("all");
              }}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Special Offers Banner */}
        {filteredDeals.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Don't Miss Out!</h3>
                <p className="text-orange-100">
                  Subscribe to get notified about new deals and exclusive offers
                </p>
              </div>
              <div className="flex gap-3 mt-4 md:mt-0">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-3 rounded-lg text-gray-800 w-full md:w-64"
                />
                <button className="px-6 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Deal Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <FaBolt className="text-orange-500 text-2xl" />
              <h4 className="font-bold text-lg">Flash Deals</h4>
            </div>
            <p className="text-gray-600">
              Limited time offers that end soon. Act fast to get the best discounts!
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <FaTruck className="text-green-500 text-2xl" />
              <h4 className="font-bold text-lg">Free Delivery</h4>
            </div>
            <p className="text-gray-600">
              Most deals include free delivery on orders over ₨ 1000.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <FaCheck className="text-blue-500 text-2xl" />
              <h4 className="font-bold text-lg">Quality Guaranteed</h4>
            </div>
            <p className="text-gray-600">
              All discounted items maintain the same high quality standards.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-orange-600 mb-2">
                <FaTag className="inline mr-2" />
                Daily Updates
              </div>
              <div className="text-gray-600">
                New deals added every day
              </div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-red-600 mb-2">
                <FaExclamationTriangle className="inline mr-2" />
                Limited Stock
              </div>
              <div className="text-gray-600">
                Popular items sell out fast
              </div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-green-600 mb-2">
                <FaCheck className="inline mr-2" />
                Easy Returns
              </div>
              <div className="text-gray-600">
                30-day return policy
              </div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                <FaShoppingCart className="inline mr-2" />
                Bulk Discounts
              </div>
              <div className="text-gray-600">
                Extra savings on larger orders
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
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-pulse-slow {
          animation: pulse 2s infinite;
        }
        .deal-timer {
          font-family: 'Courier New', monospace;
        }
      `}</style>
    </div>
  );
};

// Deal Card Component
const DealCard = ({
  deal,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  timeRemaining,
  getDealIcon,
  getCategoryIcon,
}) => {
  const isExpired = timeRemaining && timeRemaining.days === 0 && timeRemaining.hours === 0 && timeRemaining.minutes === 0;
  
  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group relative ${
      isExpired ? 'opacity-75' : ''
    }`}>
      {/* Deal Badge */}
      <div className="absolute top-3 left-3 z-10">
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
          {getDealIcon(deal.dealType)}
          <span>{deal.discount}% OFF</span>
        </div>
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(deal.id);
        }}
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg z-10 hover:bg-gray-100"
      >
        <FaHeart
          className={
            wishlist.includes(deal.id)
              ? "text-red-500 fill-current"
              : "text-gray-400"
          }
        />
      </button>

      {/* Timer */}
      {timeRemaining && !isExpired && (
        <div className="absolute top-16 left-3 right-3 z-10">
          <div className="bg-black/80 text-white px-3 py-2 rounded-lg text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1">
                <FaClock /> Ends in:
              </span>
              <span className="deal-timer font-bold">
                {timeRemaining.days > 0 ? `${timeRemaining.days}d ` : ''}
                {timeRemaining.hours}h {timeRemaining.minutes}m
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Expired Overlay */}
      {isExpired && (
        <div className="absolute inset-0 bg-black/50 z-20 flex items-center justify-center">
          <div className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold text-lg">
            DEAL EXPIRED
          </div>
        </div>
      )}

      {/* Product Image */}
      <div className="h-48 overflow-hidden bg-gray-100">
        <img
          src={deal.image}
          alt={deal.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Category & Brand */}
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            {getCategoryIcon(deal.category)}
            <span className="text-sm text-gray-500">{deal.brand}</span>
          </div>
          <div className="text-sm font-semibold text-blue-600">
            {deal.volume}
          </div>
        </div>

        {/* Name */}
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-1">
          {deal.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < Math.floor(deal.rating)
                    ? "fill-current"
                    : "text-gray-300"
                }
                size={14}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {deal.rating} ({deal.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-bold text-orange-600">
              ₨ {deal.price}
            </span>
            <span className="text-gray-400 line-through">
              ₨ {deal.originalPrice}
            </span>
            <span className="ml-auto bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-semibold">
              Save ₨ {deal.originalPrice - deal.price}
            </span>
          </div>
          <div className="text-sm text-gray-500 mt-1">
            You save {deal.discount}%
          </div>
        </div>

        {/* Nutrition Info */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="font-semibold">Calories:</span>
            <span className="text-green-600">{deal.calories}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">Sugar:</span>
            <span className="text-orange-600">{deal.sugar}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuantityChange(deal.id, -1);
              }}
              className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center disabled:opacity-50"
              disabled={(quantities[deal.id] || 1) <= 1 || isExpired}
            >
              -
            </button>
            <span className="font-semibold w-8 text-center">
              {quantities[deal.id] || 1}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuantityChange(deal.id, 1);
              }}
              className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center disabled:opacity-50"
              disabled={isExpired}
            >
              +
            </button>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(deal);
            }}
            className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors ${
              deal.inStock && !isExpired
                ? "bg-orange-600 hover:bg-orange-700 text-white"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
            disabled={!deal.inStock || isExpired}
          >
            <FaShoppingCart />
            {isExpired ? "Expired" : deal.inStock ? "Grab Deal" : "Out of Stock"}
          </button>
        </div>

        {/* Deal Type Tag */}
        <div className="mt-3 flex items-center justify-between">
          <div className={`text-xs px-3 py-1 rounded-full ${
            deal.dealType === 'flash' ? 'bg-red-100 text-red-700' :
            deal.dealType === 'daily' ? 'bg-green-100 text-green-700' :
            deal.dealType === 'best' ? 'bg-orange-100 text-orange-700' :
            'bg-purple-100 text-purple-700'
          }`}>
            {deal.dealType === 'flash' && 'FLASH DEAL'}
            {deal.dealType === 'daily' && 'DAILY DEAL'}
            {deal.dealType === 'best' && 'BEST DEAL'}
            {deal.dealType === 'bundle' && 'BUNDLE DEAL'}
          </div>
          {deal.isOrganic && (
            <div className="flex items-center gap-1 text-xs text-green-700">
              <FaLeaf /> Organic
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DealsPage;

