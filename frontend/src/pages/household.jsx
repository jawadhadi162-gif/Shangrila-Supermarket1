import React, { useState } from "react";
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
  FaHome,
  FaBroom,
  FaSoap,
  FaSprayCan,
  FaToiletPaper,
  FaTrashAlt,
  FaWeight,
  FaPercentage,
  FaCheck,
  FaClock,
  FaRecycle,
  FaInfoCircle,
  FaBatteryFull,
  FaWind,
  FaShieldAlt,
  FaTint,
  FaSnowflake,
  FaUtensils,
} from "react-icons/fa";

const HouseholdPage = () => {
  // Household categories
  const householdCategories = [
    { id: "all", name: "All Household", icon: <FaHome />, count: 35 },
    { id: "cleaning", name: "Cleaning", icon: <FaBroom />, count: 12 },
    { id: "laundry", name: "Laundry", icon: <FaSoap />, count: 8 },
    { id: "kitchen", name: "Kitchen", icon: <FaUtensils />, count: 7 },
    { id: "bathroom", name: "Bathroom", icon: <FaTint />, count: 8 },
  ];

  // 35 Household items with proper images
  const householdProducts = [
    // Cleaning Products (12 items)
    {
      id: 1,
      name: "All-Purpose Cleaner",
      category: "cleaning",
      price: 280,
      originalPrice: 320,
      rating: 4.7,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Lysol",
      discount: 13,
      inStock: true,
      isEcoFriendly: true,
      isFeatured: true,
      volume: "750 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Multi-surface cleaner for kitchen, bathroom, and floors.",
    },
    {
      id: 2,
      name: "Glass Cleaner Spray",
      category: "cleaning",
      price: 220,
      originalPrice: 250,
      rating: 4.6,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Windex",
      discount: 12,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Streak-free glass and surface cleaner.",
    },
    {
      id: 3,
      name: "Floor Cleaner Liquid",
      category: "cleaning",
      price: 350,
      originalPrice: 400,
      rating: 4.8,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Mr. Clean",
      discount: 13,
      inStock: true,
      isEcoFriendly: true,
      volume: "1 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Concentrated floor cleaner for all types of flooring.",
    },
    {
      id: 4,
      name: "Disinfectant Spray",
      category: "cleaning",
      price: 320,
      originalPrice: 380,
      rating: 4.9,
      reviews: 789,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Clorox",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 can",
      storage: "Room Temp",
      description: "Kills 99.9% of germs and viruses.",
    },
    {
      id: 5,
      name: "Bathroom Cleaner",
      category: "cleaning",
      price: 240,
      originalPrice: 280,
      rating: 4.5,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Scrubbing Bubbles",
      discount: 14,
      inStock: true,
      isEcoFriendly: true,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Powerful cleaner for tiles, tubs, and toilets.",
    },
    {
      id: 6,
      name: "Furniture Polish",
      category: "cleaning",
      price: 290,
      originalPrice: 340,
      rating: 4.4,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Pledge",
      discount: 15,
      inStock: true,
      isEcoFriendly: false,
      volume: "400 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Wood furniture polish and cleaner.",
    },
    {
      id: 7,
      name: "Oven Cleaner",
      category: "cleaning",
      price: 380,
      originalPrice: 450,
      rating: 4.6,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Easy-Off",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 can",
      storage: "Room Temp",
      description: "Heavy-duty oven and grill cleaner.",
    },
    {
      id: 8,
      name: "Carpet Cleaner",
      category: "cleaning",
      price: 420,
      originalPrice: 500,
      rating: 4.7,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Resolve",
      discount: 16,
      inStock: true,
      isEcoFriendly: true,
      volume: "1 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Deep cleaning formula for carpets and rugs.",
    },
    {
      id: 9,
      name: "Air Freshener Spray",
      category: "cleaning",
      price: 180,
      originalPrice: 220,
      rating: 4.3,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Febreze",
      discount: 18,
      inStock: true,
      isEcoFriendly: false,
      volume: "300 ml",
      quantity: "1 can",
      storage: "Room Temp",
      description: "Eliminates odors, leaves fresh scent.",
    },
    {
      id: 10,
      name: "Drain Cleaner",
      category: "cleaning",
      price: 320,
      originalPrice: 380,
      rating: 4.5,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Drano",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Powerful drain clog remover.",
    },
    {
      id: 11,
      name: "Stain Remover",
      category: "cleaning",
      price: 250,
      originalPrice: 300,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Shout",
      discount: 17,
      inStock: true,
      isEcoFriendly: true,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Pre-treatment for tough stains.",
    },
    {
      id: 12,
      name: "Disinfecting Wipes",
      category: "cleaning",
      price: 280,
      originalPrice: 350,
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=400&fit=crop&crop=center",
      brand: "Lysol",
      discount: 20,
      inStock: true,
      isEcoFriendly: false,
      volume: "75 wipes",
      quantity: "1 container",
      storage: "Room Temp",
      description: "Disinfecting wipes for surfaces and electronics.",
    },

    // Laundry Products (8 items)
    {
      id: 13,
      name: "Laundry Detergent",
      category: "laundry",
      price: 550,
      originalPrice: 650,
      rating: 4.8,
      reviews: 678,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Tide",
      discount: 15,
      inStock: true,
      isEcoFriendly: true,
      isFeatured: true,
      volume: "5 kg",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "High-efficiency laundry detergent pods.",
    },
    {
      id: 14,
      name: "Fabric Softener",
      category: "laundry",
      price: 320,
      originalPrice: 380,
      rating: 4.6,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Downy",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "3 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Liquid fabric softener for fresh scent.",
    },
    {
      id: 15,
      name: "Bleach",
      category: "laundry",
      price: 180,
      originalPrice: 220,
      rating: 4.5,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Clorox",
      discount: 18,
      inStock: true,
      isEcoFriendly: false,
      volume: "1 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Disinfecting bleach for whites.",
    },
    {
      id: 16,
      name: "Stain Remover Pen",
      category: "laundry",
      price: 150,
      originalPrice: 180,
      rating: 4.4,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Shout",
      discount: 17,
      inStock: true,
      isEcoFriendly: true,
      volume: "30 ml",
      quantity: "1 pen",
      storage: "Room Temp",
      description: "Portable stain remover for on-the-go.",
    },
    {
      id: 17,
      name: "Dryer Sheets",
      category: "laundry",
      price: 220,
      originalPrice: 260,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=400&fit=crop&crop=center",
      brand: "Bounce",
      discount: 15,
      inStock: true,
      isEcoFriendly: false,
      volume: "80 sheets",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "Anti-static dryer sheets with fresh scent.",
    },
    {
      id: 18,
      name: "Woolite Delicates",
      category: "laundry",
      price: 280,
      originalPrice: 330,
      rating: 4.6,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Woolite",
      discount: 15,
      inStock: true,
      isEcoFriendly: true,
      volume: "1 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Gentle detergent for delicates and hand wash.",
    },
    {
      id: 19,
      name: "Oxi Clean Powder",
      category: "laundry",
      price: 380,
      originalPrice: 450,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "OxiClean",
      discount: 16,
      inStock: true,
      isEcoFriendly: true,
      volume: "2 kg",
      quantity: "1 box",
      storage: "Room Temp",
      description: "Versatile stain remover powder.",
    },
    {
      id: 20,
      name: "Ironing Spray",
      category: "laundry",
      price: 190,
      originalPrice: 230,
      rating: 4.3,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Nellie's",
      discount: 17,
      inStock: true,
      isEcoFriendly: true,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Easier ironing with less wrinkles.",
    },

    // Kitchen Products (7 items)
    {
      id: 21,
      name: "Dish Soap",
      category: "kitchen",
      price: 150,
      originalPrice: 180,
      rating: 4.7,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Dawn",
      discount: 17,
      inStock: true,
      isEcoFriendly: true,
      isFeatured: true,
      volume: "750 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Powerful grease-cutting dish soap.",
    },
    {
      id: 22,
      name: "Dishwasher Pods",
      category: "kitchen",
      price: 420,
      originalPrice: 500,
      rating: 4.8,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=400&fit=crop&crop=center",
      brand: "Finish",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "48 pods",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "All-in-one dishwasher detergent pods.",
    },
    {
      id: 23,
      name: "Kitchen Towels",
      category: "kitchen",
      price: 280,
      originalPrice: 330,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1581515286348-9854c31a6a1c?w=400&h=400&fit=crop&crop=center",
      brand: "Bounty",
      discount: 15,
      inStock: true,
      isEcoFriendly: true,
      volume: "6 rolls",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "Quick-absorbing paper towels.",
    },
    {
      id: 24,
      name: "Trash Bags",
      category: "kitchen",
      price: 320,
      originalPrice: 380,
      rating: 4.5,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop&crop=center",
      brand: "Glad",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "50 bags",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "13-gallon heavy-duty trash bags.",
    },
    {
      id: 25,
      name: "Food Storage Bags",
      category: "kitchen",
      price: 180,
      originalPrice: 220,
      rating: 4.4,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop&crop=center",
      brand: "Ziploc",
      discount: 18,
      inStock: true,
      isEcoFriendly: false,
      volume: "50 bags",
      quantity: "1 box",
      storage: "Room Temp",
      description: "Freezer-safe food storage bags.",
    },
    {
      id: 26,
      name: "Aluminum Foil",
      category: "kitchen",
      price: 220,
      originalPrice: 260,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1597846159221-7eb4b4be1c8c?w=400&h=400&fit=crop&crop=center",
      brand: "Reynolds",
      discount: 15,
      inStock: true,
      isEcoFriendly: false,
      volume: "75 sq ft",
      quantity: "1 roll",
      storage: "Room Temp",
      description: "Heavy-duty aluminum foil.",
    },
    {
      id: 27,
      name: "Sponges (Pack of 10)",
      category: "kitchen",
      price: 120,
      originalPrice: 150,
      rating: 4.3,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=400&fit=crop&crop=center",
      brand: "Scotch-Brite",
      discount: 20,
      inStock: true,
      isEcoFriendly: true,
      volume: "10 pieces",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "Scrub sponges with non-scratch side.",
    },

    // Bathroom Products (8 items)
    {
      id: 28,
      name: "Toilet Paper",
      category: "bathroom",
      price: 450,
      originalPrice: 550,
      rating: 4.9,
      reviews: 789,
      image:
        "https://images.unsplash.com/photo-1584556812956-4e0e8d1c3c1e?w=400&h=400&fit=crop&crop=center",
      brand: "Charmin",
      discount: 18,
      inStock: true,
      isEcoFriendly: true,
      isFeatured: true,
      volume: "24 rolls",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "Ultra-soft toilet paper.",
    },
    {
      id: 29,
      name: "Hand Soap Refill",
      category: "bathroom",
      price: 280,
      originalPrice: 330,
      rating: 4.7,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Softsoap",
      discount: 15,
      inStock: true,
      isEcoFriendly: true,
      volume: "1 Liter",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Antibacterial hand soap refill.",
    },
    {
      id: 30,
      name: "Shower Cleaner",
      category: "bathroom",
      price: 320,
      originalPrice: 380,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Tilex",
      discount: 16,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Mold and mildew remover for showers.",
    },
    {
      id: 31,
      name: "Air Freshener",
      category: "bathroom",
      price: 190,
      originalPrice: 230,
      rating: 4.5,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Air Wick",
      discount: 17,
      inStock: true,
      isEcoFriendly: false,
      volume: "1 unit",
      quantity: "1 pack",
      storage: "Room Temp",
      description: "Automatic spray air freshener.",
    },
    {
      id: 32,
      name: "Bath Mat",
      category: "bathroom",
      price: 650,
      originalPrice: 800,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1584556812956-4e0e8d1c3c1e?w=400&h=400&fit=crop&crop=center",
      brand: "Gorilla Grip",
      discount: 19,
      inStock: true,
      isEcoFriendly: true,
      volume: "1 piece",
      quantity: "1 mat",
      storage: "Room Temp",
      description: "Non-slip bathroom floor mat.",
    },
    {
      id: 33,
      name: "Shower Curtain",
      category: "bathroom",
      price: 780,
      originalPrice: 950,
      rating: 4.7,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1584556812956-4e0e8d1c3c1e?w=400&h=400&fit=crop&crop=center",
      brand: "Mainstays",
      discount: 18,
      inStock: true,
      isEcoFriendly: false,
      volume: "1 piece",
      quantity: "1 curtain",
      storage: "Room Temp",
      description: "Waterproof polyester shower curtain.",
    },
    {
      id: 34,
      name: "Toilet Bowl Cleaner",
      category: "bathroom",
      price: 220,
      originalPrice: 260,
      rating: 4.6,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
      brand: "Lysol",
      discount: 15,
      inStock: true,
      isEcoFriendly: false,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Powerful toilet bowl cleaner.",
    },
    {
      id: 35,
      name: "Hand Sanitizer",
      category: "bathroom",
      price: 180,
      originalPrice: 220,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=400&fit=crop&crop=center",
      brand: "Purell",
      discount: 18,
      inStock: true,
      isEcoFriendly: true,
      volume: "500 ml",
      quantity: "1 bottle",
      storage: "Room Temp",
      description: "Advanced hand sanitizer with moisturizers.",
    },
  ];

  // State management
  const [products] = useState(householdProducts);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showEcoFriendlyOnly, setShowEcoFriendlyOnly] = useState(false);
  const [showBulkOnly, setShowBulkOnly] = useState(false);
  const [showHeavyDutyOnly, setShowHeavyDutyOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesEcoFriendly = !showEcoFriendlyOnly || product.isEcoFriendly;
    const matchesBulk =
      !showBulkOnly ||
      product.volume.includes("kg") ||
      product.volume.includes("Liter") ||
      product.volume.includes("rolls") ||
      product.volume.includes("pack");
    const matchesHeavyDuty =
      !showHeavyDutyOnly ||
      product.name.toLowerCase().includes("heavy") ||
      product.name.toLowerCase().includes("powerful") ||
      product.name.toLowerCase().includes("strong");
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return (
      matchesSearch &&
      matchesCategory &&
      matchesEcoFriendly &&
      matchesBulk &&
      matchesHeavyDuty &&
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

  // Add to cart functionality
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    const cartItem = {
      ...product,
      quantity,
      total: product.price * quantity,
    };

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id
      );
      if (existingItemIndex >= 0) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        updatedCart[existingItemIndex].total =
          updatedCart[existingItemIndex].price *
          updatedCart[existingItemIndex].quantity;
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

  // Calculate cart total
  const cartTotal = cart.reduce((total, item) => total + item.total, 0);

  // Calculate stats
  const totalProducts = products.length;
  const averageRating = (
    products.reduce((sum, p) => sum + p.rating, 0) / products.length
  ).toFixed(1);
  const ecoFriendlyCount = products.filter((p) => p.isEcoFriendly).length;

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-50 to-white">
      {/* Hero Header */}
      <div className="bg-linear-to-r from-purple-600 to-pink-500 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 flex items-center justify-center md:justify-start gap-3">
                <FaHome className="text-5xl" />
                <span>Household Essentials</span>
              </h1>
              <p className="text-purple-100 text-lg">
                Everything you need for a clean, organized home
              </p>
            </div>
            <div className="mt-6 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{totalProducts}</div>
                <div className="text-sm">Products</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">
                  {averageRating}
                  <FaStar className="inline ml-1 text-yellow-300" />
                </div>
                <div className="text-sm">Avg Rating</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{ecoFriendlyCount}</div>
                <div className="text-sm">Eco-Friendly</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">4</div>
                <div className="text-sm">Categories</div>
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
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-purple-700">
                <FaFilter /> Household Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">Categories</h4>
                <div className="space-y-2">
                  {householdCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-purple-100 text-purple-700 border-l-4 border-purple-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-purple-600">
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
                    className="w-full accent-purple-600"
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
                    checked={showEcoFriendlyOnly}
                    onChange={(e) => setShowEcoFriendlyOnly(e.target.checked)}
                    className="w-5 h-5 text-green-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaLeaf className="text-green-500" /> Eco-Friendly Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showBulkOnly}
                    onChange={(e) => setShowBulkOnly(e.target.checked)}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaWeight className="text-blue-600" /> Bulk Size Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showHeavyDutyOnly}
                    onChange={(e) => setShowHeavyDutyOnly(e.target.checked)}
                    className="w-5 h-5 text-orange-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaShieldAlt className="text-orange-500" /> Heavy Duty Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-teal-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-teal-500" /> Subscribe & Save
                  </span>
                </label>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setShowEcoFriendlyOnly(false);
                  setShowBulkOnly(false);
                  setShowHeavyDutyOnly(false);
                  setPriceRange([0, 1000]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Household Tips */}
            <div className="mt-6 bg-linear-to-r from-purple-50 to-pink-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-purple-700 flex items-center gap-2">
                <FaInfoCircle /> Home Care Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaRecycle className="text-green-500 mt-1" />
                  <span>Recycle empty containers properly</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaSnowflake className="text-blue-500 mt-1" />
                  <span>Store chemicals away from food</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaWind className="text-purple-500 mt-1" />
                  <span>Keep in well-ventilated areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaShieldAlt className="text-orange-500 mt-1" />
                  <span>Use gloves with strong cleaners</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-700">
                  <FaShoppingCart /> Your Household Cart
                </h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {cart.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-600">
                          {item.volume} • Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold">₨ {item.total}</span>
                    </div>
                  ))}
                  {cart.length > 5 && (
                    <p className="text-center text-sm text-gray-600">
                      +{cart.length - 5} more items
                    </p>
                  )}
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-purple-600">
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
                    className="w-full mt-3 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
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
                    placeholder="Search cleaning, laundry, kitchen, bathroom supplies..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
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
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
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
                  household items found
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
                    {filteredProducts.filter((p) => p.isEcoFriendly).length}
                  </span>{" "}
                  eco-friendly items
                </div>
                <div className="flex items-center gap-2">
                  <FaShieldAlt className="text-orange-500" />
                  <span className="font-semibold">
                    {
                      filteredProducts.filter(
                        (p) =>
                          p.name.toLowerCase().includes("heavy") ||
                          p.name.toLowerCase().includes("powerful")
                      ).length
                    }
                  </span>{" "}
                  heavy-duty items
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <HouseholdProductCard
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-purple-100"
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
                            ? "bg-purple-600 text-white"
                            : "bg-gray-100 hover:bg-purple-100"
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-purple-100"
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
                  <FaHome className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No household items found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setShowEcoFriendlyOnly(false);
                    setShowBulkOnly(false);
                    setShowHeavyDutyOnly(false);
                    setPriceRange([0, 1000]);
                  }}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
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
        <HouseholdProductModal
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
      <div className="bg-linear-to-r from-purple-50 to-pink-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₨ 2000 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaLeaf className="inline mr-2" />
                Eco-Friendly
              </div>
              <div className="text-gray-600 mt-2">
                Biodegradable and sustainable options
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600">
                <FaShieldAlt className="inline mr-2" />
                Quality Guaranteed
              </div>
              <div className="text-gray-600 mt-2">
                All products tested for effectiveness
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

// Household Product Card Component
const HouseholdProductCard = ({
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
      {product.isEcoFriendly && (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaLeaf /> Eco-Friendly
        </div>
      )}
      {product.isFeatured && (
        <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaFire /> Featured
        </div>
      )}
      {product.volume.includes("kg") ||
      product.volume.includes("Liter") ||
      product.volume.includes("rolls") ? (
        <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaWeight /> Bulk
        </div>
      ) : null}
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
      {/* Brand & Volume */}
      <div className="flex justify-between items-center mb-1">
        <div className="text-sm text-gray-500">{product.brand}</div>
        <div className="text-sm font-semibold text-purple-600 flex items-center gap-1">
          <FaHome /> {product.volume}
        </div>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-purple-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

      {/* Quantity */}
      <div className="flex items-center justify-between mb-3 text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Quantity:</span>
          <span className="text-green-600">{product.quantity}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Storage:</span>
          <span className="text-blue-600">{product.storage}</span>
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
          <FaBroom /> {product.category}
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold text-purple-600">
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
              ? "bg-purple-600 hover:bg-purple-700 text-white"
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

// Household Product Modal Component
const HouseholdProductModal = ({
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
              {product.isEcoFriendly && (
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaLeaf /> Eco-Friendly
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
              {product.volume.includes("kg") ||
              product.volume.includes("Liter") ? (
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaWeight /> Bulk Size
                </span>
              ) : null}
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
            <div className="bg-purple-50 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-lg mb-3 text-gray-700">
                Product Details
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Volume/Size:</span>
                  <span className="font-semibold text-purple-600">
                    {product.volume}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-semibold text-green-600">
                    {product.quantity}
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
                  <span className="font-semibold text-orange-600">
                    {product.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-purple-600">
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
                  <FaTruck /> Free delivery on orders over ₨ 2000
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt /> Delivered within 2-4 hours
                </div>
                <div className="flex items-center gap-2">
                  <FaShieldAlt /> Safety instructions included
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
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg font-semibold text-lg"
              >
                Add to Cart - ₨{" "}
                {(product.price * (quantities[product.id] || 1)).toFixed(2)}
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Usage & Safety:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Keep out of reach of children</li>
                <li>• Store in original container</li>
                <li>• Use in well-ventilated areas</li>
                <li>• Read label instructions before use</li>
                <li>• Wear protective gloves if needed</li>
                <li>• Return Policy: Unopened items within 14 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HouseholdPage;
