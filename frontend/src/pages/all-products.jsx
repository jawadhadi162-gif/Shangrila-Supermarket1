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
  FaEye,
  FaTimes,
  FaShoppingBasket,
  FaAppleAlt,
  FaEgg,
  FaDrumstickBite,
  FaBreadSlice,
  FaWineBottle,
  FaCookieBite,
  FaHome,
  FaUtensils,
  FaMugHot,
  FaWater,
  FaCheese,
  FaCarrot,
  FaFish,
  FaIceCream,
  FaPepperHot,
  FaLemon,
  FaSeedling,
  FaHamburger,
  FaPizzaSlice,
  FaCoffee,
  FaBeer,
  FaCandyCane,
  FaDrum,
  FaBacon,
} from "react-icons/fa";
import {
  MdLocalGroceryStore,
  MdKitchen,
  MdCleanHands,
  MdLocalDrink,
} from "react-icons/md";
import { useCart } from "../context/useCart";

const AllProductsPage = () => {
  // Categories data with icons
  const categories = [
    { id: "all", name: "All Products", icon: <FaShoppingBasket />, count: 128 },
    {
      id: "fruits",
      name: "Fruits & Vegetables",
      icon: <FaAppleAlt />,
      count: 25,
    },
    { id: "dairy", name: "Dairy & Eggs", icon: <FaEgg />, count: 18 },
    { id: "meat", name: "Meat & Fish", icon: <FaDrumstickBite />, count: 15 },
    { id: "bakery", name: "Bakery", icon: <FaBreadSlice />, count: 12 },
    { id: "beverages", name: "Beverages", icon: <FaWineBottle />, count: 22 },
    { id: "snacks", name: "Snacks", icon: <FaCookieBite />, count: 30 },
    { id: "household", name: "Household", icon: <FaHome />, count: 16 },
  ];

  // Corrected 100+ Products data with proper Unsplash images
  const initialProducts = [
    // Fruits & Vegetables (25 items)
    {
      id: 1,
      name: "Fresh Apples",
      category: "fruits",
      price: 299,
      originalPrice: 349,
      rating: 4.5,
      reviews: 128,
      image:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop&crop=center",
      brand: "Farm Fresh",
      discount: 15,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
    },
    {
      id: 2,
      name: "Bananas (1kg)",
      category: "fruits",
      price: 89,
      originalPrice: 99,
      rating: 4.2,
      reviews: 95,
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop&crop=center",
      brand: "Tropical",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 3,
      name: "Sweet Mangoes",
      category: "fruits",
      price: 599,
      originalPrice: 699,
      rating: 4.8,
      reviews: 210,
      image:
        "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop&crop=center",
      brand: "Alphonso",
      discount: 14,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 4,
      name: "Fresh Oranges",
      category: "fruits",
      price: 199,
      originalPrice: 249,
      rating: 4.3,
      reviews: 87,
      image:
        "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop&crop=center",
      brand: "Citrus King",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 5,
      name: "Fresh Grapes",
      category: "fruits",
      price: 249,
      originalPrice: 299,
      rating: 4.4,
      reviews: 63,
      image:
        "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop&crop=center",
      brand: "Vineyard",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 6,
      name: "Fresh Tomatoes",
      category: "fruits",
      price: 49,
      originalPrice: 59,
      rating: 4.1,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop&crop=center",
      brand: "Farm Fresh",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 7,
      name: "Fresh Potatoes",
      category: "fruits",
      price: 39,
      originalPrice: 45,
      rating: 4.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop&crop=center",
      brand: "Local Farm",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 8,
      name: "Fresh Onions",
      category: "fruits",
      price: 59,
      originalPrice: 69,
      rating: 4.2,
      reviews: 74,
      image:
        "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&h=300&fit=crop&crop=center",
      brand: "Farm Fresh",
      discount: 14,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 9,
      name: "Fresh Carrots",
      category: "fruits",
      price: 79,
      originalPrice: 89,
      rating: 4.5,
      reviews: 102,
      image:
        "https://images.unsplash.com/photo-1598170845058-78131a90f4bf?w=400&h=300&fit=crop&crop=center",
      brand: "Organic Valley",
      discount: 11,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 10,
      name: "Fresh Spinach",
      category: "fruits",
      price: 99,
      originalPrice: 119,
      rating: 4.6,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1540420828642-fca2c5c18abb?w=400&h=300&fit=crop&crop=center",
      brand: "Green Leaf",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 11,
      name: "Fresh Broccoli",
      category: "fruits",
      price: 129,
      originalPrice: 149,
      rating: 4.3,
      reviews: 45,
      image:
        "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop&crop=center",
      brand: "Organic Valley",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 12,
      name: "Fresh Cauliflower",
      category: "fruits",
      price: 89,
      originalPrice: 99,
      rating: 4.0,
      reviews: 32,
      image:
        "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=300&fit=crop&crop=center",
      brand: "Farm Fresh",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 13,
      name: "Fresh Bell Peppers",
      category: "fruits",
      price: 149,
      originalPrice: 169,
      rating: 4.4,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1563565375-f3fdfdbefa6a?w=400&h=300&fit=crop&crop=center",
      brand: "Colorful Farms",
      discount: 12,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 14,
      name: "Fresh Cucumbers",
      category: "fruits",
      price: 69,
      originalPrice: 79,
      rating: 4.1,
      reviews: 56,
      image:
        "https://images.unsplash.com/photo-1566771347378-0226e9b7d80e?w=400&h=300&fit=crop&crop=center",
      brand: "Cool Green",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 15,
      name: "Fresh Lemons",
      category: "fruits",
      price: 59,
      originalPrice: 69,
      rating: 4.2,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1587496679742-bad502958fbf?w=400&h=300&fit=crop&crop=center",
      brand: "Citrus King",
      discount: 14,
      inStock: true,
      isOrganic: false,
    },

    // Dairy & Eggs (18 items)
    {
      id: 16,
      name: "Fresh Milk (1L)",
      category: "dairy",
      price: 120,
      originalPrice: 140,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop&crop=center",
      brand: "Pure Dairy",
      discount: 14,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
    },
    {
      id: 17,
      name: "Farm Eggs (12 pcs)",
      category: "dairy",
      price: 180,
      originalPrice: 200,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop&crop=center",
      brand: "Happy Hens",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 18,
      name: "Butter (500g)",
      category: "dairy",
      price: 450,
      originalPrice: 500,
      rating: 4.5,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop&crop=center",
      brand: "Golden Churn",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 19,
      name: "Cheddar Cheese",
      category: "dairy",
      price: 320,
      originalPrice: 350,
      rating: 4.4,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop&crop=center",
      brand: "Cheese Master",
      discount: 9,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 20,
      name: "Greek Yogurt",
      category: "dairy",
      price: 220,
      originalPrice: 250,
      rating: 4.8,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&crop=center",
      brand: "Yogurt Delight",
      discount: 12,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 21,
      name: "Fresh Cream",
      category: "dairy",
      price: 180,
      originalPrice: 200,
      rating: 4.3,
      reviews: 76,
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&crop=center",
      brand: "Pure Dairy",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 22,
      name: "Cottage Cheese",
      category: "dairy",
      price: 150,
      originalPrice: 170,
      rating: 4.2,
      reviews: 64,
      image:
        "https://images.unsplash.com/photo-1567336273898-ebbf6eb0d3c1?w=400&h=300&fit=crop&crop=center",
      brand: "Cheese Master",
      discount: 12,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 23,
      name: "Sour Cream",
      category: "dairy",
      price: 140,
      originalPrice: 160,
      rating: 4.1,
      reviews: 45,
      image:
        "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop&crop=center",
      brand: "Dairy Pure",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },

    // Meat & Fish (15 items) - Corrected images
    {
      id: 24,
      name: "Chicken Breast (1kg)",
      category: "meat",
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
    },
    {
      id: 25,
      name: "Beef Steak (500g)",
      category: "meat",
      price: 850,
      originalPrice: 950,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
      brand: "Premium Beef",
      discount: 11,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 26,
      name: "Fresh Salmon",
      category: "meat",
      price: 1200,
      originalPrice: 1350,
      rating: 4.9,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop&crop=center",
      brand: "Ocean Fresh",
      discount: 11,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 27,
      name: "Pork Chops",
      category: "meat",
      price: 450,
      originalPrice: 500,
      rating: 4.5,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=400&h=300&fit=crop&crop=center",
      brand: "Pork Palace",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 28,
      name: "Fresh Shrimp",
      category: "meat",
      price: 950,
      originalPrice: 1100,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=400&h=300&fit=crop&crop=center",
      brand: "Sea Delight",
      discount: 14,
      inStock: true,
      isOrganic: true,
    },

    // Bakery (12 items)
    {
      id: 29,
      name: "Fresh Bread",
      category: "bakery",
      price: 80,
      originalPrice: 90,
      rating: 4.4,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
      brand: "Bread Master",
      discount: 11,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
    },
    {
      id: 30,
      name: "Croissants (4pcs)",
      category: "bakery",
      price: 250,
      originalPrice: 280,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop&crop=center",
      brand: "French Bake",
      discount: 11,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 31,
      name: "Chocolate Cake",
      category: "bakery",
      price: 650,
      originalPrice: 750,
      rating: 4.9,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=center",
      brand: "Sweet Dreams",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 32,
      name: "Bagels (6pcs)",
      category: "bakery",
      price: 220,
      originalPrice: 250,
      rating: 4.3,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop&crop=center",
      brand: "New York Style",
      discount: 12,
      inStock: true,
      isOrganic: false,
    },

    // Beverages (22 items)
    {
      id: 33,
      name: "Orange Juice (1L)",
      category: "beverages",
      price: 180,
      originalPrice: 200,
      rating: 4.5,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop&crop=center",
      brand: "Tropicana",
      discount: 10,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
    },
    {
      id: 34,
      name: "Mineral Water (6x1L)",
      category: "beverages",
      price: 150,
      originalPrice: 180,
      rating: 4.8,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop&crop=center",
      brand: "Aqua Pure",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 35,
      name: "Coffee Beans (500g)",
      category: "beverages",
      price: 850,
      originalPrice: 950,
      rating: 4.9,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&crop=center",
      brand: "Coffee Masters",
      discount: 11,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 36,
      name: "Green Tea (100 bags)",
      category: "beverages",
      price: 450,
      originalPrice: 500,
      rating: 4.7,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=300&fit=crop&crop=center",
      brand: "Herbal Bliss",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 37,
      name: "Soft Drink (2L)",
      category: "beverages",
      price: 120,
      originalPrice: 140,
      rating: 4.2,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop&crop=center",
      brand: "Cola Fresh",
      discount: 14,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 38,
      name: "Energy Drink",
      category: "beverages",
      price: 150,
      originalPrice: 180,
      rating: 4.0,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop&crop=center",
      brand: "Power Boost",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },

    // Snacks (30 items)
    {
      id: 39,
      name: "Potato Chips",
      category: "snacks",
      price: 80,
      originalPrice: 100,
      rating: 4.6,
      reviews: 678,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop&crop=center",
      brand: "Crunchy",
      discount: 20,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
    },
    {
      id: 40,
      name: "Chocolate Bar",
      category: "snacks",
      price: 120,
      originalPrice: 150,
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=400&h=300&fit=crop&crop=center",
      brand: "Choco Delight",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 41,
      name: "Cookies (Pack of 12)",
      category: "snacks",
      price: 180,
      originalPrice: 200,
      rating: 4.5,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&crop=center",
      brand: "Cookie Heaven",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 42,
      name: "Mixed Nuts (500g)",
      category: "snacks",
      price: 650,
      originalPrice: 750,
      rating: 4.7,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&crop=center",
      brand: "Nutty Delight",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 43,
      name: "Popcorn",
      category: "snacks",
      price: 100,
      originalPrice: 120,
      rating: 4.3,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1571320890735-c5c8e5c74fe4?w=400&h=300&fit=crop&crop=center",
      brand: "Pop Perfect",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 44,
      name: "Granola Bars (6pcs)",
      category: "snacks",
      price: 220,
      originalPrice: 250,
      rating: 4.4,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&crop=center",
      brand: "Healthy Bites",
      discount: 12,
      inStock: true,
      isOrganic: true,
    },

    // Household (16 items) - Corrected images
    {
      id: 45,
      name: "Laundry Detergent",
      category: "household",
      price: 450,
      originalPrice: 500,
      rating: 4.5,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1584069621576-721a053a3e6d?w=400&h=300&fit=crop&crop=center",
      brand: "Clean Fresh",
      discount: 10,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
    },
    {
      id: 46,
      name: "Dish Soap",
      category: "household",
      price: 120,
      originalPrice: 150,
      rating: 4.6,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center",
      brand: "Sparkle Clean",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 47,
      name: "Paper Towels (6 rolls)",
      category: "household",
      price: 250,
      originalPrice: 300,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1581515286348-9854c31a6a1c?w=400&h=300&fit=crop&crop=center",
      brand: "Soft & Strong",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 48,
      name: "Trash Bags (50pcs)",
      category: "household",
      price: 180,
      originalPrice: 200,
      rating: 4.3,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop&crop=center",
      brand: "Durable Bags",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },

    // Continue adding more products...
    {
      id: 49,
      name: "Toilet Paper (24 rolls)",
      category: "household",
      price: 650,
      originalPrice: 750,
      rating: 4.7,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1584556812956-4e0e8d1c3c1e?w=400&h=300&fit=crop&crop=center",
      brand: "Soft Comfort",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 50,
      name: "Hand Sanitizer",
      category: "household",
      price: 150,
      originalPrice: 180,
      rating: 4.8,
      reviews: 789,
      image:
        "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=400&h=300&fit=crop&crop=center",
      brand: "Germ Guard",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },

    // Add more diverse products - corrected images
    {
      id: 51,
      name: "Pasta (500g)",
      category: "snacks",
      price: 120,
      originalPrice: 150,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop&crop=center",
      brand: "Italian Style",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 52,
      name: "Rice (5kg)",
      category: "snacks",
      price: 450,
      originalPrice: 500,
      rating: 4.6,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop&crop=center",
      brand: "Basmati King",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 53,
      name: "Olive Oil (1L)",
      category: "snacks",
      price: 850,
      originalPrice: 950,
      rating: 4.8,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1533050487297-09b450131914?w=400&h=300&fit=crop&crop=center",
      brand: "Mediterranean",
      discount: 11,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 54,
      name: "Honey (500g)",
      category: "snacks",
      price: 350,
      originalPrice: 400,
      rating: 4.9,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1558645836-e44122a743ee?w=400&h=300&fit=crop&crop=center",
      brand: "Bee Natural",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 55,
      name: "Canned Tuna",
      category: "meat",
      price: 180,
      originalPrice: 200,
      rating: 4.5,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1574781330855-d0db8cb6c66a?w=400&h=300&fit=crop&crop=center",
      brand: "Ocean Catch",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 56,
      name: "Frozen Pizza",
      category: "snacks",
      price: 320,
      originalPrice: 350,
      rating: 4.3,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1593246049226-ded77bf90326?w=400&h=300&fit=crop&crop=center",
      brand: "Pizza Delight",
      discount: 9,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 57,
      name: "Ice Cream (1L)",
      category: "dairy",
      price: 280,
      originalPrice: 320,
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&crop=center",
      brand: "Creamy Dream",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 58,
      name: "Fresh Berries",
      category: "fruits",
      price: 299,
      originalPrice: 349,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=400&h=300&fit=crop&crop=center",
      brand: "Berry Best",
      discount: 14,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 59,
      name: "Avocados (4pcs)",
      category: "fruits",
      price: 250,
      originalPrice: 300,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=300&fit=crop&crop=center",
      brand: "Creamy Fresh",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 60,
      name: "Fresh Garlic",
      category: "fruits",
      price: 80,
      originalPrice: 100,
      rating: 4.4,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=400&h=300&fit=crop&crop=center",
      brand: "Spice King",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 61,
      name: "Ginger (100g)",
      category: "fruits",
      price: 40,
      originalPrice: 50,
      rating: 4.3,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center",
      brand: "Fresh Root",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 62,
      name: "Cabbage",
      category: "fruits",
      price: 60,
      originalPrice: 75,
      rating: 4.2,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1506808547685-e2ba962ded60?w=400&h=300&fit=crop&crop=center",
      brand: "Green Giant",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 63,
      name: "Eggplant",
      category: "fruits",
      price: 90,
      originalPrice: 110,
      rating: 4.1,
      reviews: 45,
      image:
        "https://images.unsplash.com/photo-1591386768477-1a1f03e6de67?w=400&h=300&fit=crop&crop=center",
      brand: "Purple Pride",
      discount: 18,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 64,
      name: "Mushrooms",
      category: "fruits",
      price: 150,
      originalPrice: 180,
      rating: 4.5,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=300&fit=crop&crop=center",
      brand: "Forest Fresh",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 65,
      name: "Fresh Corn",
      category: "fruits",
      price: 70,
      originalPrice: 85,
      rating: 4.4,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop&crop=center",
      brand: "Sweet Kernel",
      discount: 18,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 66,
      name: "Fresh Peas",
      category: "fruits",
      price: 110,
      originalPrice: 130,
      rating: 4.3,
      reviews: 76,
      image:
        "https://images.unsplash.com/photo-1566847438217-76e82d383f84?w=400&h=300&fit=crop&crop=center",
      brand: "Green Pods",
      discount: 15,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 67,
      name: "Fresh Lettuce",
      category: "fruits",
      price: 85,
      originalPrice: 100,
      rating: 4.5,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop&crop=center",
      brand: "Crisp Leaf",
      discount: 15,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 68,
      name: "Yogurt Drink",
      category: "beverages",
      price: 100,
      originalPrice: 120,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop&crop=center",
      brand: "Probiotic Plus",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 69,
      name: "Sports Drink",
      category: "beverages",
      price: 130,
      originalPrice: 150,
      rating: 4.2,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1623945199553-1eb5c3dd0c8e?w=400&h=300&fit=crop&crop=center",
      brand: "Hydrate Max",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 70,
      name: "Apple Cider Vinegar",
      category: "beverages",
      price: 280,
      originalPrice: 320,
      rating: 4.7,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&crop=center",
      brand: "Healthy Brew",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 71,
      name: "Herbal Tea",
      category: "beverages",
      price: 220,
      originalPrice: 250,
      rating: 4.6,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=300&fit=crop&crop=center",
      brand: "Calm Moments",
      discount: 12,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 72,
      name: "Sparkling Water",
      category: "beverages",
      price: 90,
      originalPrice: 110,
      rating: 4.3,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1602922960045-33e7e4f6c5c7?w=400&h=300&fit=crop&crop=center",
      brand: "Fizz Delight",
      discount: 18,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 73,
      name: "Fresh Squeezed Juice",
      category: "beverages",
      price: 200,
      originalPrice: 240,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&crop=center",
      brand: "Juice Bar",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 74,
      name: "Iced Coffee",
      category: "beverages",
      price: 180,
      originalPrice: 210,
      rating: 4.5,
      reviews: 198,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&crop=center",
      brand: "Cool Brew",
      discount: 14,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 75,
      name: "Protein Shake",
      category: "beverages",
      price: 250,
      originalPrice: 300,
      rating: 4.4,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1625937286074-9ca519d5d9df?w=400&h=300&fit=crop&crop=center",
      brand: "Muscle Fuel",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 76,
      name: "Lemonade",
      category: "beverages",
      price: 120,
      originalPrice: 150,
      rating: 4.6,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop&crop=center",
      brand: "Summer Cool",
      discount: 20,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 77,
      name: "Coconut Water",
      category: "beverages",
      price: 180,
      originalPrice: 220,
      rating: 4.7,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1560264287-9f398f3c49c3?w=400&h=300&fit=crop&crop=center",
      brand: "Tropical Splash",
      discount: 18,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 78,
      name: "Smoothie Mix",
      category: "beverages",
      price: 320,
      originalPrice: 380,
      rating: 4.5,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1553530666-ba11d7f72676?w=400&h=300&fit=crop&crop=center",
      brand: "Blend Perfect",
      discount: 16,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 79,
      name: "Wheat Bread",
      category: "bakery",
      price: 100,
      originalPrice: 120,
      rating: 4.4,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
      brand: "Whole Grain",
      discount: 17,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 80,
      name: "Baguette",
      category: "bakery",
      price: 120,
      originalPrice: 150,
      rating: 4.3,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop&crop=center",
      brand: "French Classic",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 81,
      name: "Donuts (6pcs)",
      category: "bakery",
      price: 280,
      originalPrice: 320,
      rating: 4.8,
      reviews: 267,
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop&crop=center",
      brand: "Sweet Ring",
      discount: 13,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 82,
      name: "Muffins (4pcs)",
      category: "bakery",
      price: 220,
      originalPrice: 250,
      rating: 4.5,
      reviews: 198,
      image:
        "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=400&h=300&fit=crop&crop=center",
      brand: "Morning Delight",
      discount: 12,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 83,
      name: "Cookies (Chocolate Chip)",
      category: "bakery",
      price: 180,
      originalPrice: 200,
      rating: 4.7,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&crop=center",
      brand: "Cookie Monster",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 84,
      name: "Brownies (6pcs)",
      category: "bakery",
      price: 250,
      originalPrice: 280,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1564355808539-22fda35db7aa?w=400&h=300&fit=crop&crop=center",
      brand: "Choco Heaven",
      discount: 11,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 85,
      name: "Cinnamon Rolls",
      category: "bakery",
      price: 320,
      originalPrice: 350,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop&crop=center",
      brand: "Sweet Spiral",
      discount: 9,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 86,
      name: "Fresh Buns (8pcs)",
      category: "bakery",
      price: 150,
      originalPrice: 180,
      rating: 4.4,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
      brand: "Bun Master",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 87,
      name: "Pita Bread",
      category: "bakery",
      price: 100,
      originalPrice: 120,
      rating: 4.3,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop&crop=center",
      brand: "Mediterranean",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 88,
      name: "Fresh Pizza Base",
      category: "bakery",
      price: 80,
      originalPrice: 100,
      rating: 4.5,
      reviews: 145,
      image:
        "https://images.unsplash.com/photo-1620374645498-af6bd1a7c16a?w=400&h=300&fit=crop&crop=center",
      brand: "Pizza Ready",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 89,
      name: "Garlic Bread",
      category: "bakery",
      price: 150,
      originalPrice: 180,
      rating: 4.6,
      reviews: 178,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop&crop=center",
      brand: "Garlic Lovers",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 90,
      name: "Fresh Pretzels",
      category: "bakery",
      price: 200,
      originalPrice: 240,
      rating: 4.4,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop&crop=center",
      brand: "Twisted Treat",
      discount: 17,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 91,
      name: "Sourdough Bread",
      category: "bakery",
      price: 180,
      originalPrice: 200,
      rating: 4.7,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
      brand: "Artisan Bake",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 92,
      name: "Fresh Baguette",
      category: "bakery",
      price: 120,
      originalPrice: 150,
      rating: 4.5,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop&crop=center",
      brand: "French Tradition",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 93,
      name: "Breakfast Cereal",
      category: "snacks",
      price: 350,
      originalPrice: 400,
      rating: 4.6,
      reviews: 289,
      image:
        "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=400&h=300&fit=crop&crop=center",
      brand: "Morning Start",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 94,
      name: "Oatmeal (1kg)",
      category: "snacks",
      price: 220,
      originalPrice: 250,
      rating: 4.7,
      reviews: 198,
      image:
        "https://images.unsplash.com/photo-1556760544-74068565f05c?w=400&h=300&fit=crop&crop=center",
      brand: "Healthy Grains",
      discount: 12,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 95,
      name: "Protein Bars (6pcs)",
      category: "snacks",
      price: 450,
      originalPrice: 500,
      rating: 4.5,
      reviews: 167,
      image:
        "https://images.unsplash.com/photo-1585561728800-9bce3e3f069a?w=400&h=300&fit=crop&crop=center",
      brand: "Energy Boost",
      discount: 10,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 96,
      name: "Dried Fruits Mix",
      category: "snacks",
      price: 550,
      originalPrice: 650,
      rating: 4.8,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1602524812560-4a4d5f4c4c4d?w=400&h=300&fit=crop&crop=center",
      brand: "Natural Sweet",
      discount: 15,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 97,
      name: "Trail Mix",
      category: "snacks",
      price: 380,
      originalPrice: 450,
      rating: 4.4,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&crop=center",
      brand: "Adventure Fuel",
      discount: 16,
      inStock: true,
      isOrganic: true,
    },
    {
      id: 98,
      name: "Rice Cakes",
      category: "snacks",
      price: 180,
      originalPrice: 200,
      rating: 4.3,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=400&h=300&fit=crop&crop=center",
      brand: "Light Snack",
      discount: 10,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 99,
      name: "Cheese Puffs",
      category: "snacks",
      price: 120,
      originalPrice: 150,
      rating: 4.2,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop&crop=center",
      brand: "Cheesy Crunch",
      discount: 20,
      inStock: true,
      isOrganic: false,
    },
    {
      id: 100,
      name: "Dark Chocolate",
      category: "snacks",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=400&h=300&fit=crop&crop=center",
      brand: "Premium Cocoa",
      discount: 13,
      inStock: true,
      isOrganic: true,
    },
  ];

  // State management
  const [products] = useState(initialProducts);
  const { addToCart: contextAddToCart, cart, cartTotal } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showOrganicOnly, setShowOrganicOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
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
    const matchesOrganic = !showOrganicOnly || product.isOrganic;
    const matchesFeatured = !showFeaturedOnly || product.isFeatured;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return (
      matchesSearch &&
      matchesCategory &&
      matchesOrganic &&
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

  // Add to cart functionality - using context
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;

    // Create a clean product object with all necessary fields
    const productToAdd = {
      id: product.id,
      _id: product.id, // Ensure both id and _id are set for compatibility
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      brand: product.brand,
      description: product.description,
      isOrganic: product.isOrganic,
      discount: product.discount,
    };

    contextAddToCart(productToAdd, quantity);

    // Reset quantity for this product
    setQuantities((prev) => ({
      ...prev,
      [product.id]: 1,
    }));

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
  const totalProducts = products.length;
  const totalCategories = categories.length;
  const averageRating = (
    products.reduce((sum, p) => sum + p.rating, 0) / products.length
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Header */}
      {/* <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
                <FaShoppingBasket /> All Products
              </h1>
              <p className="text-green-100">
                Discover {totalProducts}+ items across {totalCategories}{" "}
                categories
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{totalProducts}+</div>
                <div className="text-sm">Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {averageRating}
                  <FaStar className="inline text-yellow-300" />
                </div>
                <div className="text-sm">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  UPTO {Math.max(...products.map((p) => p.discount))}%
                </div>
                <div className="text-sm">Discount</div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in flex items-center gap-2">
          <FaShoppingCart /> Added {showCartNotification} to cart!
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FaFilter /> Filters
              </h3>
              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-green-100 text-green-700"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-gray-600">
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
                    max="5000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₨ {priceRange[0]}</span>
                    <span>₨ {priceRange[1]}</span>
                  </div>
                </div>
              </div>
              {/* Other Filters */}
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOrganicOnly}
                    onChange={(e) => setShowOrganicOnly(e.target.checked)}
                    className="w-5 h-5 text-green-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaLeaf className="text-green-500" /> Organic Products Only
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
                    <FaFire className="text-orange-500" /> Featured Products
                    Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-blue-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-blue-500" /> Free Shipping
                    Available
                  </span>
                </label>
              </div>
              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setShowOrganicOnly(false);
                  setShowFeaturedOnly(false);
                  setPriceRange([0, 5000]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaShoppingCart /> Your Cart
                </h3>
                <div className="space-y-3">
                  {cart.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-600">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold">₨ {item.total}</span>
                    </div>
                  ))}
                  {cart.length > 3 && (
                    <p className="text-center text-sm text-gray-600">
                      +{cart.length - 3} more items
                    </p>
                  )}
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-bold">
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
                      className="w-full mt-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                    >
                      Checkout Now
                    </button>
                  </div>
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
                    placeholder="Search products, brands, categories..."
                    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>

                {/* View Mode and Sort */}
                <div className="flex items-center gap-4">
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${
                        viewMode === "grid" ? "bg-white shadow" : ""
                      }`}
                    >
                      Grid
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${
                        viewMode === "list" ? "bg-white shadow" : ""
                      }`}
                    >
                      List
                    </button>
                  </div>

                  <select
                    className="border rounded-lg px-3 py-2"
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
                  products found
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
                  organic products
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {viewMode === "grid" ? (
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
            ) : (
              <div className="space-y-4">
                {currentProducts.map((product) => (
                  <ProductListCard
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
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50"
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
                            : "bg-gray-100 hover:bg-gray-200"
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
                    className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50"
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
                  <FaShoppingBasket className="inline text-gray-400" />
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
                    setShowFeaturedOnly(false);
                    setPriceRange([0, 5000]);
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

      {/* Footer Stats */}
      <div className="bg-linear-to-r from-green-50 to-blue-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {totalProducts}+
              </div>
              <div className="text-gray-600">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {totalCategories}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {averageRating}
                <FaStar className="inline text-yellow-500" />
              </div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">
                UPTO {Math.max(...products.map((p) => p.discount))}%
              </div>
              <div className="text-gray-600">Maximum Discount</div>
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
const ProductCard = ({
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
        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {product.discount}% OFF
        </div>
      )}
      {product.isOrganic && (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <FaLeaf /> Organic
        </div>
      )}
      {product.isFeatured && (
        <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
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
      className="h-48 overflow-hidden cursor-pointer"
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
      {/* Brand */}
      <div className="text-sm text-gray-500 mb-1">{product.brand}</div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-green-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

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
            addToCart(product);
          }}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors ${
            product.inStock
              ? "bg-green-500 hover:bg-green-600 text-white"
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

// Product List Card Component
const ProductListCard = ({
  product,
  quantities,
  handleQuantityChange,
  addToCart,
  toggleWishlist,
  wishlist,
  setSelectedProduct,
}) => (
  <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
    <div className="flex gap-4">
      {/* Image */}
      <div className="w-32 h-32 shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-lg cursor-pointer"
          onClick={() => setSelectedProduct(product)}
        />
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex justify-between">
          <div>
            <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
            <h3
              className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-green-600"
              onClick={() => setSelectedProduct(product)}
            >
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-3">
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
                      size={14}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{product.rating}</span>
              </div>
              <span className="text-sm text-gray-600">
                {product.reviews} reviews
              </span>
              {product.isOrganic && (
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <FaLeaf /> Organic
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end">
            {/* Price */}
            <div className="text-right mb-4">
              <div className="text-2xl font-bold text-green-600">
                ₨ {product.price}
              </div>
              {product.originalPrice && (
                <div className="text-gray-400 line-through">
                  ₨ {product.originalPrice}
                </div>
              )}
              {product.discount > 0 && (
                <div className="text-red-500 font-semibold">
                  Save {product.discount}%
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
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
                  addToCart(product);
                }}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold"
                disabled={!product.inStock}
              >
                Add to Cart
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <FaHeart
                  className={
                    wishlist.includes(product.id)
                      ? "text-red-500 fill-current"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Product Modal Component
const ProductModal = ({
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
            <div className="flex gap-2 mt-4">
              {product.isOrganic && (
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaLeaf /> Organic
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

              <div className="text-sm text-gray-600">
                <div className="flex items-center gap-2 mb-2">
                  <FaTruck /> Free delivery on orders over ₨ 1500
                </div>
                <div className="flex items-center gap-2">
                  <FaBolt /> Usually delivered in 2-4 hours
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(product.id, -1)}
                  className="w-10 h-10 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center"
                  disabled={(quantities[product.id] || 1) <= 1}
                >
                  -
                </button>
                <span className="font-semibold text-xl w-8 text-center">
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

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Product Details:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Category: {product.category}</li>
                <li>• Brand: {product.brand}</li>
                <li>
                  • Status: {product.inStock ? "In Stock" : "Out of Stock"}
                </li>
                <li>• Delivery: Free on orders over ₨ 1500</li>
                <li>• Return Policy: 7-day money back guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AllProductsPage;
