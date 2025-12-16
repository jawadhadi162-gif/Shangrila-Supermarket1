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
  FaCookie,
  FaCandyCane,
  FaSeedling,
  FaUtensils,
  FaAppleAlt,
  FaGlassWhiskey,
  FaStore,
} from "react-icons/fa";

const SnacksPage = () => {
  // Snacks categories
  const snackCategories = [
    { id: "all", name: "All Snacks", icon: <FaStore />, count: 43 },
    { id: "chips", name: "Chips & Crisps", icon: <FaCookie />, count: 8 },
    { id: "chocolate", name: "Chocolates", icon: <FaCandyCane />, count: 7 },
    { id: "nuts", name: "Nuts & Seeds", icon: <FaSeedling />, count: 6 },
    { id: "cookies", name: "Cookies", icon: <FaCookie />, count: 5 },
    { id: "biscuits", name: "Biscuits", icon: <FaCookie />, count: 5 },
    { id: "instant", name: "Instant Snacks", icon: <FaUtensils />, count: 4 },
    { id: "health", name: "Healthy Snacks", icon: <FaAppleAlt />, count: 5 },
    { id: "drinks", name: "Beverages", icon: <FaGlassWhiskey />, count: 3 },
  ];

  // 43 Snack Products with proper images
  const snackProducts = [
    // Chips & Crisps (8 items)
    {
      id: 1,
      name: "Classic Potato Chips",
      category: "chips",
      price: 80,
      originalPrice: 100,
      rating: 4.7,
      reviews: 245,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Classic salted potato chips, crispy and delicious",
      brand: "Lay's",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "150g",
      flavor: "Classic Salted",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 2,
      name: "Sour Cream & Onion Chips",
      category: "chips",
      price: 85,
      originalPrice: 110,
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Tangy sour cream with onion flavored chips",
      brand: "Pringles",
      discount: 23,
      inStock: true,
      isFresh: true,
      weight: "165g",
      flavor: "Sour Cream & Onion",
      type: "Vegetarian",
      expiry: "8 months",
    },
    {
      id: 3,
      name: "Barbecue Chips",
      category: "chips",
      price: 90,
      originalPrice: 120,
      rating: 4.6,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Smoky barbecue flavored potato chips",
      brand: "Lay's",
      discount: 25,
      inStock: true,
      isFresh: true,
      weight: "150g",
      flavor: "Barbecue",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 4,
      name: "Cheese & Jalapeño Crisps",
      category: "chips",
      price: 95,
      originalPrice: 130,
      rating: 4.9,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Spicy jalapeño with cheesy flavor crisps",
      brand: "Doritos",
      discount: 27,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "160g",
      flavor: "Cheese & Jalapeño",
      type: "Vegetarian",
      expiry: "7 months",
    },
    {
      id: 5,
      name: "Salt & Vinegar Chips",
      category: "chips",
      price: 75,
      originalPrice: 95,
      rating: 4.5,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Tangy salt and vinegar flavored chips",
      brand: "Kurkure",
      discount: 21,
      inStock: true,
      isFresh: true,
      weight: "140g",
      flavor: "Salt & Vinegar",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 6,
      name: "Sweet Chili Chips",
      category: "chips",
      price: 100,
      originalPrice: 140,
      rating: 4.7,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Sweet and spicy chili flavored chips",
      brand: "Pringles",
      discount: 29,
      inStock: true,
      isFresh: true,
      weight: "170g",
      flavor: "Sweet Chili",
      type: "Vegetarian",
      expiry: "8 months",
    },
    {
      id: 7,
      name: "Masala Munch",
      category: "chips",
      price: 65,
      originalPrice: 85,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Indian masala flavored corn chips",
      brand: "Kurkure",
      discount: 24,
      inStock: true,
      isFresh: true,
      weight: "130g",
      flavor: "Masala",
      type: "Vegetarian",
      expiry: "5 months",
    },
    {
      id: 8,
      name: "Sea Salt Chips",
      category: "chips",
      price: 85,
      originalPrice: 110,
      rating: 4.4,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
      description: "Sea salt flavored premium potato chips",
      brand: "Tyrrells",
      discount: 23,
      inStock: true,
      isFresh: true,
      weight: "150g",
      flavor: "Sea Salt",
      type: "Vegetarian",
      expiry: "6 months",
    },

    // Chocolates (7 items)
    {
      id: 9,
      name: "Dark Chocolate Bar",
      category: "chocolate",
      price: 120,
      originalPrice: 150,
      rating: 4.8,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "70% dark chocolate bar, rich and bitter-sweet",
      brand: "Lindt",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "100g",
      flavor: "Dark Chocolate",
      type: "Vegetarian",
      expiry: "12 months",
    },
    {
      id: 10,
      name: "Milk Chocolate Bar",
      category: "chocolate",
      price: 110,
      originalPrice: 140,
      rating: 4.7,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Creamy milk chocolate bar",
      brand: "Cadbury",
      discount: 21,
      inStock: true,
      isFresh: true,
      weight: "110g",
      flavor: "Milk Chocolate",
      type: "Vegetarian",
      expiry: "12 months",
    },
    {
      id: 11,
      name: "White Chocolate",
      category: "chocolate",
      price: 130,
      originalPrice: 160,
      rating: 4.6,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Smooth and creamy white chocolate bar",
      brand: "Lindt",
      discount: 19,
      inStock: true,
      isFresh: true,
      weight: "100g",
      flavor: "White Chocolate",
      type: "Vegetarian",
      expiry: "10 months",
    },
    {
      id: 12,
      name: "Hazelnut Chocolate",
      category: "chocolate",
      price: 150,
      originalPrice: 200,
      rating: 4.9,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Chocolate with whole hazelnuts",
      brand: "Ferrero",
      discount: 25,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "135g",
      flavor: "Hazelnut",
      type: "Vegetarian",
      expiry: "10 months",
    },
    {
      id: 13,
      name: "Caramel Chocolate",
      category: "chocolate",
      price: 140,
      originalPrice: 180,
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Chocolate with liquid caramel filling",
      brand: "Cadbury",
      discount: 22,
      inStock: true,
      isFresh: true,
      weight: "120g",
      flavor: "Caramel",
      type: "Vegetarian",
      expiry: "11 months",
    },
    {
      id: 14,
      name: "Assorted Chocolates",
      category: "chocolate",
      price: 280,
      originalPrice: 350,
      rating: 4.7,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Assorted chocolate collection",
      brand: "Hershey's",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "250g",
      flavor: "Assorted",
      type: "Vegetarian",
      expiry: "12 months",
    },
    {
      id: 15,
      name: "Orange Chocolate",
      category: "chocolate",
      price: 125,
      originalPrice: 160,
      rating: 4.5,
      reviews: 112,
      image:
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
      description: "Dark chocolate with orange zest",
      brand: "Lindt",
      discount: 22,
      inStock: true,
      isFresh: true,
      weight: "100g",
      flavor: "Orange",
      type: "Vegetarian",
      expiry: "10 months",
    },

    // Nuts & Seeds (6 items)
    {
      id: 16,
      name: "Roasted Almonds",
      category: "nuts",
      price: 350,
      originalPrice: 400,
      rating: 4.8,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Premium roasted almonds, unsalted",
      brand: "Nature's Basket",
      discount: 13,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "200g",
      flavor: "Roasted",
      type: "Vegetarian",
      expiry: "3 months",
    },
    {
      id: 17,
      name: "Cashew Nuts",
      category: "nuts",
      price: 450,
      originalPrice: 500,
      rating: 4.7,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Whole cashew nuts, premium quality",
      brand: "Happilo",
      discount: 10,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Plain",
      type: "Vegetarian",
      expiry: "3 months",
    },
    {
      id: 18,
      name: "Mixed Nuts Pack",
      category: "nuts",
      price: 550,
      originalPrice: 650,
      rating: 4.9,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Assorted mixed nuts pack",
      brand: "Nutraj",
      discount: 15,
      inStock: true,
      isFresh: true,
      weight: "300g",
      flavor: "Mixed",
      type: "Vegetarian",
      expiry: "4 months",
    },
    {
      id: 19,
      name: "Pistachios",
      category: "nuts",
      price: 600,
      originalPrice: 700,
      rating: 4.8,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Premium quality pistachios",
      brand: "Wonderland",
      discount: 14,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Plain",
      type: "Vegetarian",
      expiry: "3 months",
    },
    {
      id: 20,
      name: "Roasted Peanuts",
      category: "nuts",
      price: 180,
      originalPrice: 220,
      rating: 4.6,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Salt roasted peanuts",
      brand: "Haldiram's",
      discount: 18,
      inStock: true,
      isFresh: true,
      weight: "250g",
      flavor: "Salt Roasted",
      type: "Vegetarian",
      expiry: "3 months",
    },
    {
      id: 21,
      name: "Sunflower Seeds",
      category: "nuts",
      price: 120,
      originalPrice: 150,
      rating: 4.5,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1623271160662-a6e6a8e30e6e?w=400&h=300&fit=crop",
      description: "Roasted sunflower seeds",
      brand: "Nature's Basket",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Roasted",
      type: "Vegetarian",
      expiry: "3 months",
    },

    // Cookies (5 items)
    {
      id: 22,
      name: "Butter Cookies Tin",
      category: "cookies",
      price: 280,
      originalPrice: 320,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Assorted butter cookies in decorative tin",
      brand: "Danish",
      discount: 13,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "300g",
      flavor: "Butter",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 23,
      name: "Chocolate Chip Cookies",
      category: "cookies",
      price: 150,
      originalPrice: 180,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Homestyle chocolate chip cookies",
      brand: "Britannia",
      discount: 17,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Chocolate Chip",
      type: "Vegetarian",
      expiry: "4 months",
    },
    {
      id: 24,
      name: "Oatmeal Raisin Cookies",
      category: "cookies",
      price: 130,
      originalPrice: 160,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Healthy oatmeal cookies with raisins",
      brand: "McVitie's",
      discount: 19,
      inStock: true,
      isFresh: true,
      weight: "180g",
      flavor: "Oatmeal Raisin",
      type: "Vegetarian",
      expiry: "5 months",
    },
    {
      id: 25,
      name: "Cream Biscuits",
      category: "cookies",
      price: 90,
      originalPrice: 120,
      rating: 4.5,
      reviews: 112,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Cream filled sandwich biscuits",
      brand: "Parle",
      discount: 25,
      inStock: true,
      isFresh: true,
      weight: "150g",
      flavor: "Cream",
      type: "Vegetarian",
      expiry: "4 months",
    },
    {
      id: 26,
      name: "Ginger Snaps",
      category: "cookies",
      price: 110,
      originalPrice: 140,
      rating: 4.4,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
      description: "Spicy ginger snap cookies",
      brand: "McVitie's",
      discount: 21,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Ginger",
      type: "Vegetarian",
      expiry: "5 months",
    },

    // Biscuits (5 items)
    {
      id: 27,
      name: "Marie Biscuits",
      category: "biscuits",
      price: 60,
      originalPrice: 75,
      rating: 4.5,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      description: "Light and crisp Marie biscuits",
      brand: "Britannia",
      discount: 20,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "300g",
      flavor: "Plain",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 28,
      name: "Digestive Biscuits",
      category: "biscuits",
      price: 80,
      originalPrice: 100,
      rating: 4.6,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      description: "Whole wheat digestive biscuits",
      brand: "McVitie's",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "250g",
      flavor: "Whole Wheat",
      type: "Vegetarian",
      expiry: "5 months",
    },
    {
      id: 29,
      name: "Crackers",
      category: "biscuits",
      price: 70,
      originalPrice: 90,
      rating: 4.4,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      description: "Plain salted crackers",
      brand: "Unibic",
      discount: 22,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Salted",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 30,
      name: "Chocolate Cream Biscuits",
      category: "biscuits",
      price: 100,
      originalPrice: 130,
      rating: 4.7,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      description: "Chocolate cream filled biscuits",
      brand: "Oreo",
      discount: 23,
      inStock: true,
      isFresh: true,
      weight: "150g",
      flavor: "Chocolate Cream",
      type: "Vegetarian",
      expiry: "5 months",
    },
    {
      id: 31,
      name: "Butter Cookies Pack",
      category: "biscuits",
      price: 120,
      originalPrice: 150,
      rating: 4.5,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
      description: "Rich butter cookies pack",
      brand: "Sunfeast",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Butter",
      type: "Vegetarian",
      expiry: "4 months",
    },

    // Instant Snacks (4 items)
    {
      id: 32,
      name: "Instant Noodles (Pack of 5)",
      category: "instant",
      price: 150,
      originalPrice: 200,
      rating: 4.8,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=300&fit=crop",
      description: "Instant noodles, ready in 2 minutes",
      brand: "Maggi",
      discount: 25,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "350g",
      flavor: "Masala",
      type: "Vegetarian",
      expiry: "9 months",
    },
    {
      id: 33,
      name: "Instant Pasta",
      category: "instant",
      price: 180,
      originalPrice: 240,
      rating: 4.7,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=300&fit=crop",
      description: "Instant pasta with cheese sauce",
      brand: "Top Ramen",
      discount: 25,
      inStock: true,
      isFresh: true,
      weight: "300g",
      flavor: "Cheese",
      type: "Vegetarian",
      expiry: "8 months",
    },
    {
      id: 34,
      name: "Instant Soup Mix",
      category: "instant",
      price: 120,
      originalPrice: 160,
      rating: 4.6,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=300&fit=crop",
      description: "Instant vegetable soup mix",
      brand: "Knorr",
      discount: 25,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Vegetable",
      type: "Vegetarian",
      expiry: "10 months",
    },
    {
      id: 35,
      name: "Instant Oatmeal",
      category: "instant",
      price: 200,
      originalPrice: 250,
      rating: 4.5,
      reviews: 112,
      image:
        "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=300&fit=crop",
      description: "Instant oatmeal with fruits",
      brand: "Quaker",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "400g",
      flavor: "Fruits",
      type: "Vegetarian",
      expiry: "8 months",
    },

    // Healthy Snacks (5 items)
    {
      id: 36,
      name: "Granola Bars (Pack of 6)",
      category: "health",
      price: 250,
      originalPrice: 300,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop",
      description: "Healthy granola bars with nuts and honey",
      brand: "Kellogg's",
      discount: 17,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "240g",
      flavor: "Mixed Nuts",
      type: "Vegetarian",
      expiry: "4 months",
    },
    {
      id: 37,
      name: "Protein Bars",
      category: "health",
      price: 300,
      originalPrice: 350,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop",
      description: "High protein chocolate bars",
      brand: "MuscleBlaze",
      discount: 14,
      inStock: true,
      isFresh: true,
      weight: "200g",
      flavor: "Chocolate",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 38,
      name: "Rice Cakes",
      category: "health",
      price: 120,
      originalPrice: 150,
      rating: 4.4,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop",
      description: "Low calorie rice cakes",
      brand: "Quaker",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "180g",
      flavor: "Plain",
      type: "Vegetarian",
      expiry: "5 months",
    },
    {
      id: 39,
      name: "Dried Fruit Mix",
      category: "health",
      price: 280,
      originalPrice: 320,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop",
      description: "Assorted dried fruits mix",
      brand: "Happilo",
      discount: 13,
      inStock: true,
      isFresh: true,
      weight: "250g",
      flavor: "Mixed Fruits",
      type: "Vegetarian",
      expiry: "6 months",
    },
    {
      id: 40,
      name: "Energy Bites",
      category: "health",
      price: 180,
      originalPrice: 220,
      rating: 4.5,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop",
      description: "Date and nut energy bites",
      brand: "Nature's Basket",
      discount: 18,
      inStock: true,
      isFresh: true,
      weight: "150g",
      flavor: "Dates & Nuts",
      type: "Vegetarian",
      expiry: "3 months",
    },

    // Beverages (3 items)
    {
      id: 41,
      name: "Soft Drinks (6 Pack)",
      category: "drinks",
      price: 180,
      originalPrice: 240,
      rating: 4.6,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
      description: "Assorted soft drinks pack",
      brand: "Coca-Cola",
      discount: 25,
      inStock: true,
      isFresh: true,
      isFeatured: true,
      weight: "2L",
      flavor: "Assorted",
      type: "Vegetarian",
      expiry: "9 months",
    },
    {
      id: 42,
      name: "Energy Drink (4 Pack)",
      category: "drinks",
      price: 200,
      originalPrice: 250,
      rating: 4.5,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
      description: "Energy drink cans pack",
      brand: "Red Bull",
      discount: 20,
      inStock: true,
      isFresh: true,
      weight: "1L",
      flavor: "Original",
      type: "Vegetarian",
      expiry: "8 months",
    },
    {
      id: 43,
      name: "Fruit Juice (1L)",
      category: "drinks",
      price: 150,
      originalPrice: 200,
      rating: 4.7,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
      description: "Mixed fruit juice",
      brand: "Real",
      discount: 25,
      inStock: true,
      isFresh: true,
      weight: "1L",
      flavor: "Mixed Fruit",
      type: "Vegetarian",
      expiry: "6 months",
    },
  ];

  // State management
  const { cart, addToCart: contextAddToCart } = useCart();
  const products = snackProducts;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFreshOnly, setShowFreshOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 700]);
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
    <div className="min-h-screen bg-linear-to-b from-green-50 to-white">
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
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-green-700">
                <FaFilter /> Snacks Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">
                  Snack Types
                </h4>
                <div className="space-y-2">
                  {snackCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-green-100 text-green-700 border-l-4 border-green-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-green-600">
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
                    max="700"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-green-600"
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
                  setPriceRange([0, 700]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Snack Tips */}
            <div className="mt-6 bg-linear-to-r from-green-50 to-emerald-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-green-700 flex items-center gap-2">
                <FaInfoCircle /> Snack Handling Tips
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaTemperatureHigh className="text-green-500 mt-1" />
                  <span>Store in cool, dry place</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaClock className="text-green-500 mt-1" />
                  <span>Check expiry date before consumption</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-green-500 mt-1" />
                  <span>Keep packaging sealed for freshness</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaWeight className="text-green-500 mt-1" />
                  <span>Store away from direct sunlight</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-700">
                  <FaShoppingCart /> Your Snack Cart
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
                    <span className="text-green-600">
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
                    className="w-full mt-3 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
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
                    placeholder="Search for chips, chocolates, biscuits..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500"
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
                    className="border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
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
                  snack items found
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
                <SnackProductCard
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-green-100"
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
                            ? "bg-green-600 text-white"
                            : "bg-gray-100 hover:bg-green-100"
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-green-100"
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
                  <FaCookie className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No snack products found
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
                    setPriceRange([0, 700]);
                  }}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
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
        <SnackProductModal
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
      <div className="bg-linear-to-r from-green-50 to-emerald-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₨ 500 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaShieldAlt className="inline mr-2" />
                Quality Guarantee
              </div>
              <div className="text-gray-600 mt-2">
                100% fresh, properly packaged snacks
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

// Snack Product Card Component
const SnackProductCard = ({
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
      {product.type === "Vegetarian" && (
        <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaLeaf /> Veg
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
        <div className="text-sm font-semibold text-green-600 flex items-center gap-1">
          <FaWeight /> {product.weight}
        </div>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-green-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

      {/* Flavor Info */}
      <div className="flex items-center justify-between mb-3 text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Flavor:</span>
          <span className="text-green-600">{product.flavor}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Type:</span>
          <span className="text-blue-600">{product.type}</span>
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
              ? "bg-green-600 hover:bg-green-700 text-white"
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

// Snack Product Modal Component
const SnackProductModal = ({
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
              {product.type === "Vegetarian" && (
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaLeaf /> Vegetarian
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
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-lg mb-3 text-gray-700">
                Product Details
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Flavor:</span>
                  <span className="font-semibold text-green-600">
                    {product.flavor}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-semibold text-blue-600">
                    {product.type}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-semibold text-green-600">
                    {product.weight}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expiry:</span>
                  <span className="font-semibold text-blue-600">
                    {product.expiry}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-green-600">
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
                  <FaTruck /> Free delivery on orders over ₨ 500
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt /> Delivered within 1-2 hours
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
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-semibold text-lg"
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
                <li>• Flavor: {product.flavor}</li>
                <li>• Type: {product.type}</li>
                <li>• Expiry: {product.expiry}</li>
                <li>• Return Policy: 7-day return policy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SnacksPage;
