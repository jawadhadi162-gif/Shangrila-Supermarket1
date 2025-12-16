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
  FaTag,
  FaTimes,
  FaBolt,
  FaTruck,
  FaWeight,
  FaClock,
  FaCheck,
  FaTemperatureHigh,
  FaShieldAlt,
  FaInfoCircle,
  FaSprayCan,
  FaSoap,
  FaTooth,
  FaShower,
  FaCut,
  FaFemale,
  FaMale,
  FaHandsWash,
  FaMedkit,
} from "react-icons/fa";

// Main component
const PersonalCarePage = () => {
  // Personal Care categories
  const personalCareCategories = [
    { id: "all", name: "All Personal Care", icon: <FaMedkit />, count: 33 },
    {
      id: "shampoo",
      name: "Shampoo & Conditioner",
      icon: <FaShower />,
      count: 7,
    },
    { id: "soap", name: "Soap & Body Wash", icon: <FaSoap />, count: 6 },
    { id: "oral", name: "Oral Care", icon: <FaTooth />, count: 5 },
    { id: "skin", name: "Skin Care", icon: <FaFemale />, count: 6 },
    { id: "deodorant", name: "Deodorants", icon: <FaSprayCan />, count: 3 },
    { id: "hair", name: "Hair Care", icon: <FaCut />, count: 4 },
    { id: "men", name: "Men's Care", icon: <FaMale />, count: 2 },
  ];

  // Personal Care items - 33 products
  const personalCareProducts = [
    {
      id: 1,
      name: "Anti-Dandruff Shampoo",
      category: "shampoo",
      price: 450,
      originalPrice: 550,
      rating: 4.7,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Head & Shoulders",
      discount: 18,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "400ml",
      skinType: "All Hair Types",
      benefits: "Fights dandruff, soothes scalp",
      expiry: "24 months",
      description:
        "Professional anti-dandruff shampoo for healthy scalp and hair.",
    },
    {
      id: 2,
      name: "Moisturizing Body Wash",
      category: "soap",
      price: 320,
      originalPrice: 400,
      rating: 4.5,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Dove",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "500ml",
      skinType: "Dry Skin",
      benefits: "24hr moisture, nourishes skin",
      expiry: "30 months",
      description: "Rich lather body wash with 1/4 moisturizing cream.",
    },
    {
      id: 3,
      name: "Charcoal Toothpaste",
      category: "oral",
      price: 180,
      originalPrice: 220,
      rating: 4.8,
      reviews: 342,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Colgate",
      discount: 18,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "150g",
      skinType: "All",
      benefits: "Whitening, fresh breath",
      expiry: "36 months",
      description: "Advanced charcoal formula for whitening and fresh breath.",
    },
    {
      id: 4,
      name: "Vitamin C Face Serum",
      category: "skin",
      price: 850,
      originalPrice: 1100,
      rating: 4.9,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Neutrogena",
      discount: 23,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "30ml",
      skinType: "Combination",
      benefits: "Brightens, evens skin tone",
      expiry: "18 months",
      description: "Potent Vitamin C serum for glowing, radiant skin.",
    },
    {
      id: 5,
      name: "Men's Roll On Deodorant",
      category: "deodorant",
      price: 220,
      originalPrice: 280,
      rating: 4.4,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Nivea",
      discount: 21,
      inStock: true,
      isFresh: false,
      isFeatured: false,
      weight: "50ml",
      skinType: "All Skin Types",
      benefits: "48hr protection, fresh scent",
      expiry: "48 months",
      description: "Long-lasting protection with a fresh masculine scent.",
    },
    {
      id: 6,
      name: "Argan Oil Hair Mask",
      category: "hair",
      price: 650,
      originalPrice: 800,
      rating: 4.6,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Moroccanoil",
      discount: 19,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "250ml",
      skinType: "Damaged Hair",
      benefits: "Repairs, adds shine",
      expiry: "24 months",
      description: "Intensive repair treatment with pure argan oil.",
    },
    {
      id: 7,
      name: "Sunscreen SPF 50+",
      category: "skin",
      price: 420,
      originalPrice: 520,
      rating: 4.7,
      reviews: 298,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "La Roche-Posay",
      discount: 19,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "50ml",
      skinType: "Sensitive",
      benefits: "UVA/UVB protection, water resistant",
      expiry: "18 months",
      description: "Broad spectrum sunscreen for sensitive skin.",
    },
    {
      id: 8,
      name: "Electric Toothbrush",
      category: "oral",
      price: 1899,
      originalPrice: 2499,
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Oral-B",
      discount: 24,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "200g",
      skinType: "All",
      benefits: "Deep clean, gum care",
      expiry: "N/A",
      description: "Professional electric toothbrush with 3D cleaning action.",
    },
    {
      id: 9,
      name: "Tea Tree Shampoo",
      category: "shampoo",
      price: 380,
      originalPrice: 460,
      rating: 4.5,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "The Body Shop",
      discount: 17,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "400ml",
      skinType: "Oily Scalp",
      benefits: "Purifies, balances oil",
      expiry: "24 months",
      description: "Tea tree oil shampoo for oily scalp and hair.",
    },
    {
      id: 10,
      name: "Liquid Hand Soap",
      category: "soap",
      price: 150,
      originalPrice: 190,
      rating: 4.3,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Lifebuoy",
      discount: 21,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "500ml",
      skinType: "All Skin Types",
      benefits: "Kills 99.9% germs",
      expiry: "36 months",
      description: "Antibacterial hand wash for complete protection.",
    },
    {
      id: 11,
      name: "Men's Face Wash",
      category: "men",
      price: 280,
      originalPrice: 350,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Garnier",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "100g",
      skinType: "Oily Skin",
      benefits: "Oil control, deep cleanse",
      expiry: "30 months",
      description: "Activated charcoal face wash for men.",
    },
    {
      id: 12,
      name: "Hair Growth Oil",
      category: "hair",
      price: 320,
      originalPrice: 400,
      rating: 4.4,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Biotin",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "100ml",
      skinType: "Thinning Hair",
      benefits: "Reduces hair fall, promotes growth",
      expiry: "24 months",
      description: "Natural hair growth oil with biotin and herbs.",
    },
    {
      id: 13,
      name: "Mouthwash Fresh Mint",
      category: "oral",
      price: 210,
      originalPrice: 270,
      rating: 4.5,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Listerine",
      discount: 22,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "500ml",
      skinType: "All",
      benefits: "Kills germs, fresh breath",
      expiry: "48 months",
      description: "Antiseptic mouthwash for complete oral care.",
    },
    {
      id: 14,
      name: "Aloe Vera Gel",
      category: "skin",
      price: 180,
      originalPrice: 240,
      rating: 4.7,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Wow",
      discount: 25,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "300ml",
      skinType: "Sensitive",
      benefits: "Soothes, moisturizes, heals",
      expiry: "24 months",
      description: "Pure aloe vera gel for skin and hair.",
    },
    {
      id: 15,
      name: "Anti-Perspirant Spray",
      category: "deodorant",
      price: 260,
      originalPrice: 330,
      rating: 4.3,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Axe",
      discount: 21,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "150ml",
      skinType: "All Skin Types",
      benefits: "72hr freshness",
      expiry: "60 months",
      description: "Long-lasting anti-perspirant body spray.",
    },
    {
      id: 16,
      name: "Sulfate-Free Shampoo",
      category: "shampoo",
      price: 520,
      originalPrice: 650,
      rating: 4.8,
      reviews: 198,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Sebamed",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "200ml",
      skinType: "Sensitive Scalp",
      benefits: "Gentle, pH balanced",
      expiry: "24 months",
      description: "Daily care shampoo for sensitive scalp.",
    },
    {
      id: 17,
      name: "Ayurvedic Soap",
      category: "soap",
      price: 120,
      originalPrice: 150,
      rating: 4.6,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Medimix",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "125g",
      skinType: "All Skin Types",
      benefits: "18 herbs, antibacterial",
      expiry: "36 months",
      description: "Traditional ayurvedic soap with medicinal herbs.",
    },
    {
      id: 18,
      name: "Toothbrush 8-pack",
      category: "oral",
      price: 240,
      originalPrice: 300,
      rating: 4.4,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Colgate",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "N/A",
      skinType: "All",
      benefits: "Soft bristles, ergonomic",
      expiry: "N/A",
      description: "Soft bristle toothbrushes for gentle cleaning.",
    },
    {
      id: 19,
      name: "Night Repair Cream",
      category: "skin",
      price: 750,
      originalPrice: 950,
      rating: 4.7,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Olay",
      discount: 21,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "50g",
      skinType: "Mature Skin",
      benefits: "Anti-aging, repairs overnight",
      expiry: "24 months",
      description: "Night cream for skin repair and regeneration.",
    },
    {
      id: 20,
      name: "Leave-in Conditioner",
      category: "hair",
      price: 420,
      originalPrice: 520,
      rating: 4.5,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "TRESemmé",
      discount: 19,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "200ml",
      skinType: "Dry Hair",
      benefits: "Detangles, adds shine",
      expiry: "30 months",
      description: "Keratin smooth leave-in conditioner.",
    },
    {
      id: 21,
      name: "Men's Shaving Foam",
      category: "men",
      price: 190,
      originalPrice: 240,
      rating: 4.3,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Gillette",
      discount: 21,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "200g",
      skinType: "Sensitive",
      benefits: "Lubricates, protects skin",
      expiry: "48 months",
      description: "Sensitive skin shaving foam with aloe.",
    },
    {
      id: 22,
      name: "Baby Shampoo",
      category: "shampoo",
      price: 280,
      originalPrice: 350,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Johnson's",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "500ml",
      skinType: "Baby Skin",
      benefits: "Tear-free, gentle",
      expiry: "36 months",
      description: "Mild shampoo specially formulated for babies.",
    },
    {
      id: 23,
      name: "Exfoliating Body Scrub",
      category: "soap",
      price: 380,
      originalPrice: 480,
      rating: 4.6,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "St. Ives",
      discount: 21,
      inStock: true,
      isFresh: false,
      isFeatured: false,
      weight: "250g",
      skinType: "All Skin Types",
      benefits: "Removes dead skin, smoothens",
      expiry: "24 months",
      description: "Apricot scrub for glowing skin.",
    },
    {
      id: 24,
      name: "Dental Floss",
      category: "oral",
      price: 90,
      originalPrice: 120,
      rating: 4.2,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Oral-B",
      discount: 25,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "50m",
      skinType: "All",
      benefits: "Removes plaque, mint flavor",
      expiry: "60 months",
      description: "Essential dental floss for complete oral hygiene.",
    },
    {
      id: 25,
      name: "Hyaluronic Acid Serum",
      category: "skin",
      price: 680,
      originalPrice: 850,
      rating: 4.9,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "The Ordinary",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "30ml",
      skinType: "Dry Skin",
      benefits: "Hydrates, plumps skin",
      expiry: "18 months",
      description: "Pure hyaluronic acid for intense hydration.",
    },
    {
      id: 26,
      name: "Dry Shampoo",
      category: "hair",
      price: 320,
      originalPrice: 400,
      rating: 4.5,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Batiste",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: false,
      weight: "200ml",
      skinType: "Oily Hair",
      benefits: "Refreshes, adds volume",
      expiry: "36 months",
      description: "Instant hair refresh between washes.",
    },
    {
      id: 27,
      name: "Luxury Bath Soak",
      category: "soap",
      price: 580,
      originalPrice: 720,
      rating: 4.7,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "L'Occitane",
      discount: 19,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "500g",
      skinType: "All Skin Types",
      benefits: "Relaxes, moisturizes",
      expiry: "24 months",
      description: "Lavender-scented bath salts for relaxation.",
    },
    {
      id: 28,
      name: "Whitening Strips",
      category: "oral",
      price: 1299,
      originalPrice: 1699,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Crest",
      discount: 24,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "14 strips",
      skinType: "All",
      benefits: "Professional whitening",
      expiry: "24 months",
      description: "Professional teeth whitening strips.",
    },
    {
      id: 29,
      name: "Retinol Night Cream",
      category: "skin",
      price: 950,
      originalPrice: 1200,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "CeraVe",
      discount: 21,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "30ml",
      skinType: "Aging Skin",
      benefits: "Reduces wrinkles, firms",
      expiry: "18 months",
      description: "Retinol cream for anti-aging benefits.",
    },
    {
      id: 30,
      name: "Keratin Shampoo",
      category: "shampoo",
      price: 480,
      originalPrice: 600,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Matrix",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: true,
      weight: "300ml",
      skinType: "Frizzy Hair",
      benefits: "Smooths, controls frizz",
      expiry: "24 months",
      description: "Keratin-infused shampoo for smooth hair.",
    },
    {
      id: 31,
      name: "Sport Deodorant",
      category: "deodorant",
      price: 240,
      originalPrice: 300,
      rating: 4.4,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Old Spice",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: false,
      weight: "85g",
      skinType: "All Skin Types",
      benefits: "Sweat control, sport scent",
      expiry: "48 months",
      description: "High endurance deodorant for active men.",
    },
    {
      id: 32,
      name: "Organic Face Wash",
      category: "skin",
      price: 350,
      originalPrice: 450,
      rating: 4.7,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "Himalaya",
      discount: 22,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "100ml",
      skinType: "Normal to Oily",
      benefits: "Natural, deep cleans",
      expiry: "30 months",
      description: "Neem and turmeric face wash for clear skin.",
    },
    {
      id: 33,
      name: "Color Protect Shampoo",
      category: "shampoo",
      price: 550,
      originalPrice: 690,
      rating: 4.5,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop&crop=center",
      brand: "L'Oréal",
      discount: 20,
      inStock: true,
      isFresh: false,
      isFeatured: false,
      weight: "250ml",
      skinType: "Colored Hair",
      benefits: "Preserves color, adds shine",
      expiry: "24 months",
      description: "Sulfate-free shampoo for color-treated hair.",
    },
  ];

  // State management
  const { cart, addToCart: contextAddToCart } = useCart();
  const products = personalCareProducts;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFreshOnly, setShowFreshOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // Update category counts
  const updateCategoryCounts = () => {
    return personalCareCategories.map((category) => {
      if (category.id === "all") {
        return { ...category, count: products.length };
      }
      const count = products.filter((p) => p.category === category.id).length;
      return { ...category, count };
    });
  };

  const updatedCategories = updateCategoryCounts();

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

  // Add to cart using global context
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

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in flex items-center gap-2">
          <FaShoppingCart /> Added {showCartNotification} to cart!
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-700">
                <FaFilter /> Personal Care Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">Care Types</h4>
                <div className="space-y-2">
                  {updatedCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-blue-100 text-blue-700 border-l-4 border-blue-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-blue-600">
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
                    max="2000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹ {priceRange[0]}</span>
                    <span>₹ {priceRange[1]}</span>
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
                    <FaLeaf className="text-green-500" /> Fresh Stock Only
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
                    className="w-5 h-5 text-purple-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-purple-500" /> Free Delivery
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
                  setPriceRange([0, 2000]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Personal Care Tips */}
            <div className="mt-6 bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-blue-700 flex items-center gap-2">
                <FaInfoCircle /> Personal Care Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaTemperatureHigh className="text-blue-500 mt-1" />
                  <span>Store in cool, dry place away from sunlight</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaClock className="text-blue-500 mt-1" />
                  <span>Check expiry date before use</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-blue-500 mt-1" />
                  <span>Always patch test new products</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaWeight className="text-blue-500 mt-1" />
                  <span>Use as directed on packaging</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-700">
                  <FaShoppingCart /> Your Personal Care Cart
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
                      <span className="font-semibold">₹ {item.total}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-blue-600">
                      ₹ {cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      alert(
                        `Proceeding to checkout with total: ₹ ${cartTotal.toFixed(
                          2
                        )}`
                      )
                    }
                    className="w-full mt-3 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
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
                    placeholder="Search for shampoo, soap, toothpaste..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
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
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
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
                  personal care items found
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
                  fresh items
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
                <ProductCard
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-blue-100"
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
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 hover:bg-blue-100"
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-blue-100"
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
                  <FaMedkit className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No personal care products found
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
                    setPriceRange([0, 2000]);
                  }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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
        <ProductModal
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
      <div className="bg-linear-to-r from-blue-50 to-indigo-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₹ 1000 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaShieldAlt className="inline mr-2" />
                Quality Guarantee
              </div>
              <div className="text-gray-600 mt-2">
                100% genuine, authentic products
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                <FaBolt className="inline mr-2" />
                Fast Delivery
              </div>
              <div className="text-gray-600 mt-2">
                Delivered within 2-3 hours of order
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

// Product Card Component
function ProductCard({
  product,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  setSelectedProduct,
}) {
  const quantity = quantities[product.id] || 1;

  return (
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
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg z-10 hover:bg-gray-100 transition-colors"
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
          <div className="text-sm font-semibold text-blue-600 flex items-center gap-1">
            <FaWeight /> {product.weight}
          </div>
        </div>

        {/* Name */}
        <h3
          className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-blue-600 line-clamp-1 transition-colors"
          onClick={() => setSelectedProduct(product)}
        >
          {product.name}
        </h3>

        {/* Skin Type & Benefits */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-700">Type:</span>
            <span className="text-blue-600">{product.skinType}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-700">Expiry:</span>
            <span className="text-green-600">{product.expiry}</span>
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
            <FaClock /> Exp: {product.expiry}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ₹ {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through">
              ₹ {product.originalPrice}
            </span>
          )}
          <span className="text-green-500 font-semibold text-sm ml-auto">
            Save ₹ {product.originalPrice - product.price}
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
              className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center transition-colors"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="font-semibold w-8 text-center">{quantity}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuantityChange(product.id, 1);
              }}
              className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center transition-colors"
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
                ? "bg-blue-600 hover:bg-blue-700 text-white"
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
}

// Product Modal Component
function ProductModal({
  product,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  onClose,
}) {
  const quantity = quantities[product.id] || 1;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg z-10 hover:bg-gray-100 transition-colors"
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
                    <FaLeaf /> Fresh Stock
                  </span>
                )}
                {product.isFeatured && (
                  <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    <FaFire /> Featured
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                    {product.discount}% OFF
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
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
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
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-bold text-lg mb-3 text-gray-700">
                  Product Details
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Skin Type:</span>
                    <span className="font-semibold text-blue-600">
                      {product.skinType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weight:</span>
                    <span className="font-semibold text-blue-600">
                      {product.weight}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Benefits:</span>
                    <span className="font-semibold text-green-600">
                      {product.benefits}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expiry:</span>
                    <span className="font-semibold text-green-600">
                      {product.expiry}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-4xl font-bold text-blue-600">
                    ₹ {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through">
                      ₹ {product.originalPrice}
                    </span>
                  )}
                  <span className="text-green-500 font-semibold text-lg">
                    Save ₹ {product.originalPrice - product.price}
                  </span>
                </div>

                <div className="text-sm text-gray-600 space-y-2">
                  <div className="flex items-center gap-2">
                    <FaTruck /> Free delivery on orders over ₹ 1000
                  </div>
                  <div className="flex items-center gap-2">
                    <FaBolt /> Delivered within 2-3 hours
                  </div>
                  <div className="flex items-center gap-2">
                    <FaTemperatureHigh /> Store in cool, dry place
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(product.id, -1)}
                    className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center transition-colors"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="font-semibold text-xl w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(product.id, 1)}
                    className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => {
                    addToCart(product);
                    onClose();
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors"
                >
                  Add to Cart - ₹ {(product.price * quantity).toFixed(2)}
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2">Additional Information:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Category: {product.category}</li>
                  <li>• Brand: {product.brand}</li>
                  <li>• Skin Type: {product.skinType}</li>
                  <li>• Benefits: {product.benefits}</li>
                  <li>• Expiry: {product.expiry}</li>
                  <li>• Return Policy: 30-day return policy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple default export - इसको हटाया नहीं है
export default PersonalCarePage;
