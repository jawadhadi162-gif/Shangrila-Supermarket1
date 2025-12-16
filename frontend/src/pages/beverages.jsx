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
  FaWineBottle,
  FaGlassMartini,
  FaCoffee,
  FaBeer,
  FaWineGlassAlt,
  FaTemperatureLow,
  FaWeight,
  FaPercentage,
  FaCheck,
  FaClock,
  FaIceCream,
  FaInfoCircle,
  FaBatteryFull,
  FaSeedling,
  FaUmbrellaBeach,
} from "react-icons/fa";

const BeveragesPage = () => {
  // Beverage categories
  const beverageCategories = [
    { id: "all", name: "All Beverages", icon: <FaWineBottle />, count: 50 },
    { id: "juices", name: "Juices", icon: <FaGlassMartini />, count: 12 },
    {
      id: "softdrinks",
      name: "Soft Drinks",
      icon: <FaGlassMartini />,
      count: 10,
    },
    { id: "energy", name: "Energy Drinks", icon: <FaBatteryFull />, count: 6 },
    { id: "water", name: "Water & Soda", icon: <FaWineBottle />, count: 8 },
    { id: "tea", name: "Tea", icon: <FaCoffee />, count: 7 },
    { id: "coffee", name: "Coffee", icon: <FaCoffee />, count: 7 },
  ];

  // 50 Beverage items with proper images
  const beverageProducts = [
    // Juices (12 items)
    {
      id: 1,
      name: "Fresh Orange Juice (1L)",
      category: "juices",
      price: 250,
      originalPrice: 300,
      rating: 4.8,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop&crop=center",
      brand: "Tropicana",
      discount: 17,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      volume: "1 Liter",
      calories: "45 cal/100ml",
      sugar: "8g/100ml",
      storage: "Refrigerate",
      description: "100% pure orange juice with pulp, no added sugar.",
    },
    {
      id: 2,
      name: "Apple Juice (1L)",
      category: "juices",
      price: 220,
      originalPrice: 250,
      rating: 4.6,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&crop=center",
      brand: "Minute Maid",
      discount: 12,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "46 cal/100ml",
      sugar: "10g/100ml",
      storage: "Refrigerate",
      description: "Crisp apple juice, perfect for breakfast.",
    },
    {
      id: 3,
      name: "Mango Nectar (1L)",
      category: "juices",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop&crop=center",
      brand: "Looza",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "52 cal/100ml",
      sugar: "12g/100ml",
      storage: "Room Temp",
      description: "Rich and creamy mango nectar drink.",
    },
    {
      id: 4,
      name: "Cranberry Juice (1L)",
      category: "juices",
      price: 300,
      originalPrice: 350,
      rating: 4.5,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1553530666-ba11d7f72676?w=400&h=400&fit=crop&crop=center",
      brand: "Ocean Spray",
      discount: 14,
      inStock: true,
      isOrganic: true,
      volume: "1 Liter",
      calories: "54 cal/100ml",
      sugar: "13g/100ml",
      storage: "Refrigerate",
      description: "Tart cranberry juice, great for health.",
    },
    {
      id: 5,
      name: "Pineapple Juice (1L)",
      category: "juices",
      price: 240,
      originalPrice: 280,
      rating: 4.7,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&crop=center",
      brand: "Dole",
      discount: 14,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "53 cal/100ml",
      sugar: "11g/100ml",
      storage: "Refrigerate",
      description: "Tropical pineapple juice, refreshing taste.",
    },
    {
      id: 6,
      name: "Mixed Berry Juice (750ml)",
      category: "juices",
      price: 320,
      originalPrice: 380,
      rating: 4.8,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1553530666-ba11d7f72676?w=400&h=400&fit=crop&crop=center",
      brand: "Naked Juice",
      discount: 16,
      inStock: true,
      isOrganic: true,
      volume: "750 ml",
      calories: "58 cal/100ml",
      sugar: "14g/100ml",
      storage: "Refrigerate",
      description: "Antioxidant-rich mixed berry juice.",
    },
    {
      id: 7,
      name: "Grape Juice (1L)",
      category: "juices",
      price: 260,
      originalPrice: 300,
      rating: 4.4,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&crop=center",
      brand: "Welch's",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "60 cal/100ml",
      sugar: "15g/100ml",
      storage: "Room Temp",
      description: "100% Concord grape juice.",
    },
    {
      id: 8,
      name: "Carrot Juice (500ml)",
      category: "juices",
      price: 180,
      originalPrice: 200,
      rating: 4.3,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&crop=center",
      brand: "Bolthouse",
      discount: 10,
      inStock: true,
      isOrganic: true,
      volume: "500 ml",
      calories: "40 cal/100ml",
      sugar: "9g/100ml",
      storage: "Refrigerate",
      description: "Fresh carrot juice with vitamin A.",
    },
    {
      id: 9,
      name: "Pomegranate Juice (1L)",
      category: "juices",
      price: 350,
      originalPrice: 400,
      rating: 4.9,
      reviews: 278,
      image:
        "https://images.unsplash.com/photo-1553530666-ba11d7f72676?w=400&h=400&fit=crop&crop=center",
      brand: "POM Wonderful",
      discount: 13,
      inStock: true,
      isOrganic: true,
      volume: "1 Liter",
      calories: "65 cal/100ml",
      sugar: "16g/100ml",
      storage: "Refrigerate",
      description: "Pure pomegranate juice, antioxidant rich.",
    },
    {
      id: 10,
      name: "Lemonade (2L)",
      category: "juices",
      price: 150,
      originalPrice: 180,
      rating: 4.6,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop&crop=center",
      brand: "Minute Maid",
      discount: 17,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "40 cal/100ml",
      sugar: "10g/100ml",
      storage: "Refrigerate",
      description: "Classic lemonade, sweet and tangy.",
    },
    {
      id: 11,
      name: "Guava Nectar (1L)",
      category: "juices",
      price: 270,
      originalPrice: 310,
      rating: 4.5,
      reviews: 134,
      image:
        "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop&crop=center",
      brand: "Jumex",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "56 cal/100ml",
      sugar: "13g/100ml",
      storage: "Room Temp",
      description: "Tropical guava nectar drink.",
    },
    {
      id: 12,
      name: "Vegetable Juice (500ml)",
      category: "juices",
      price: 220,
      originalPrice: 250,
      rating: 4.2,
      reviews: 98,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&crop=center",
      brand: "V8",
      discount: 12,
      inStock: true,
      isOrganic: true,
      volume: "500 ml",
      calories: "30 cal/100ml",
      sugar: "8g/100ml",
      storage: "Refrigerate",
      description: "Low-sodium vegetable juice blend.",
    },

    // Soft Drinks (10 items)
    {
      id: 13,
      name: "Coca-Cola (2L)",
      category: "softdrinks",
      price: 120,
      originalPrice: 150,
      rating: 4.7,
      reviews: 1234,
      image:
        "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=400&fit=crop&crop=center",
      brand: "Coca-Cola",
      discount: 20,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
      volume: "2 Liter",
      calories: "42 cal/100ml",
      sugar: "10.6g/100ml",
      storage: "Room Temp",
      description: "Classic Coca-Cola, refreshing taste.",
    },
    {
      id: 14,
      name: "Pepsi (2L)",
      category: "softdrinks",
      price: 110,
      originalPrice: 140,
      rating: 4.6,
      reviews: 987,
      image:
        "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=400&fit=crop&crop=center",
      brand: "Pepsi",
      discount: 21,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "41 cal/100ml",
      sugar: "11g/100ml",
      storage: "Room Temp",
      description: "The choice of a new generation.",
    },
    {
      id: 15,
      name: "Sprite (2L)",
      category: "softdrinks",
      price: 100,
      originalPrice: 130,
      rating: 4.5,
      reviews: 765,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "Coca-Cola",
      discount: 23,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "38 cal/100ml",
      sugar: "9g/100ml",
      storage: "Room Temp",
      description: "Lemon-lime soda, crisp and clear.",
    },
    {
      id: 16,
      name: "7UP (2L)",
      category: "softdrinks",
      price: 105,
      originalPrice: 135,
      rating: 4.4,
      reviews: 654,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "PepsiCo",
      discount: 22,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "39 cal/100ml",
      sugar: "9.5g/100ml",
      storage: "Room Temp",
      description: "Fresh and clean lemon-lime taste.",
    },
    {
      id: 17,
      name: "Fanta Orange (2L)",
      category: "softdrinks",
      price: 115,
      originalPrice: 145,
      rating: 4.6,
      reviews: 543,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "Coca-Cola",
      discount: 21,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "44 cal/100ml",
      sugar: "10.5g/100ml",
      storage: "Room Temp",
      description: "Bursting with orange flavor.",
    },
    {
      id: 18,
      name: "Mirinda Orange (2L)",
      category: "softdrinks",
      price: 100,
      originalPrice: 125,
      rating: 4.3,
      reviews: 432,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "PepsiCo",
      discount: 20,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "43 cal/100ml",
      sugar: "10g/100ml",
      storage: "Room Temp",
      description: "Fun-filled orange soda.",
    },
    {
      id: 19,
      name: "Mountain Dew (2L)",
      category: "softdrinks",
      price: 125,
      originalPrice: 155,
      rating: 4.5,
      reviews: 321,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "PepsiCo",
      discount: 19,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "46 cal/100ml",
      sugar: "12g/100ml",
      storage: "Room Temp",
      description: "Do the Dew with extreme citrus flavor.",
    },
    {
      id: 20,
      name: "Dr Pepper (2L)",
      category: "softdrinks",
      price: 130,
      originalPrice: 160,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "Keurig",
      discount: 19,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "42 cal/100ml",
      sugar: "10.5g/100ml",
      storage: "Room Temp",
      description: "23 flavors in one delicious drink.",
    },
    {
      id: 21,
      name: "Schweppes Ginger Ale (2L)",
      category: "softdrinks",
      price: 140,
      originalPrice: 170,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "Schweppes",
      discount: 18,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "35 cal/100ml",
      sugar: "8.5g/100ml",
      storage: "Room Temp",
      description: "Refreshing ginger ale soda.",
    },
    {
      id: 22,
      name: "Root Beer (2L)",
      category: "softdrinks",
      price: 135,
      originalPrice: 165,
      rating: 4.3,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop&crop=center",
      brand: "A&W",
      discount: 18,
      inStock: true,
      isOrganic: false,
      volume: "2 Liter",
      calories: "45 cal/100ml",
      sugar: "11g/100ml",
      storage: "Room Temp",
      description: "Classic root beer flavor.",
    },

    // Energy Drinks (6 items)
    {
      id: 23,
      name: "Red Bull (250ml)",
      category: "energy",
      price: 180,
      originalPrice: 200,
      rating: 4.8,
      reviews: 987,
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Red Bull",
      discount: 10,
      inStock: true,
      isOrganic: false,
      isFeatured: true,
      volume: "250 ml",
      calories: "45 cal/100ml",
      sugar: "11g/100ml",
      storage: "Room Temp",
      description: "Gives you wings! Energy drink.",
    },
    {
      id: 24,
      name: "Monster Energy (500ml)",
      category: "energy",
      price: 220,
      originalPrice: 250,
      rating: 4.7,
      reviews: 876,
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Monster",
      discount: 12,
      inStock: true,
      isOrganic: false,
      volume: "500 ml",
      calories: "47 cal/100ml",
      sugar: "12g/100ml",
      storage: "Room Temp",
      description: "Unleash the beast energy drink.",
    },
    {
      id: 25,
      name: "Rockstar Energy (500ml)",
      category: "energy",
      price: 200,
      originalPrice: 230,
      rating: 4.5,
      reviews: 543,
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Rockstar",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "500 ml",
      calories: "50 cal/100ml",
      sugar: "13g/100ml",
      storage: "Room Temp",
      description: "Party like a rockstar energy drink.",
    },
    {
      id: 26,
      name: "Gatorade (1L)",
      category: "energy",
      price: 150,
      originalPrice: 180,
      rating: 4.6,
      reviews: 654,
      image:
        "https://images.unsplash.com/photo-1623945199553-1eb5c3dd0c8e?w=400&h=400&fit=crop&crop=center",
      brand: "Gatorade",
      discount: 17,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "25 cal/100ml",
      sugar: "6g/100ml",
      storage: "Room Temp",
      description: "Sports drink with electrolytes.",
    },
    {
      id: 27,
      name: "Powerade (1L)",
      category: "energy",
      price: 140,
      originalPrice: 170,
      rating: 4.4,
      reviews: 432,
      image:
        "https://images.unsplash.com/photo-1623945199553-1eb5c3dd0c8e?w=400&h=400&fit=crop&crop=center",
      brand: "Powerade",
      discount: 18,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "24 cal/100ml",
      sugar: "6.5g/100ml",
      storage: "Room Temp",
      description: "Fuel your performance sports drink.",
    },
    {
      id: 28,
      name: "Lucozade (500ml)",
      category: "energy",
      price: 160,
      originalPrice: 190,
      rating: 4.3,
      reviews: 321,
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop&crop=center",
      brand: "Lucozade",
      discount: 16,
      inStock: true,
      isOrganic: false,
      volume: "500 ml",
      calories: "48 cal/100ml",
      sugar: "11.5g/100ml",
      storage: "Room Temp",
      description: "Original energy and glucose drink.",
    },

    // Water & Soda (8 items)
    {
      id: 29,
      name: "Mineral Water (6x1L)",
      category: "water",
      price: 180,
      originalPrice: 220,
      rating: 4.9,
      reviews: 1234,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center",
      brand: "Aquafina",
      discount: 18,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      volume: "6 x 1 Liter",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Pure mineral water, 6 pack.",
    },
    {
      id: 30,
      name: "Sparkling Water (1L)",
      category: "water",
      price: 80,
      originalPrice: 100,
      rating: 4.5,
      reviews: 456,
      image:
        "https://images.unsplash.com/photo-1602922960045-33e7e4f6c5c7?w=400&h=400&fit=crop&crop=center",
      brand: "Perrier",
      discount: 20,
      inStock: true,
      isOrganic: true,
      volume: "1 Liter",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Natural sparkling mineral water.",
    },
    {
      id: 31,
      name: "Tonic Water (1L)",
      category: "water",
      price: 120,
      originalPrice: 150,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1602922960045-33e7e4f6c5c7?w=400&h=400&fit=crop&crop=center",
      brand: "Schweppes",
      discount: 20,
      inStock: true,
      isOrganic: false,
      volume: "1 Liter",
      calories: "35 cal/100ml",
      sugar: "8g/100ml",
      storage: "Room Temp",
      description: "Classic tonic water with quinine.",
    },
    {
      id: 32,
      name: "Club Soda (1L)",
      category: "water",
      price: 90,
      originalPrice: 110,
      rating: 4.3,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1602922960045-33e7e4f6c5c7?w=400&h=400&fit=crop&crop=center",
      brand: "Canada Dry",
      discount: 18,
      inStock: true,
      isOrganic: true,
      volume: "1 Liter",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Crisp and refreshing club soda.",
    },
    {
      id: 33,
      name: "Coconut Water (500ml)",
      category: "water",
      price: 150,
      originalPrice: 180,
      rating: 4.7,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1560264287-9f398f3c49c3?w=400&h=400&fit=crop&crop=center",
      brand: "Vita Coco",
      discount: 17,
      inStock: true,
      isOrganic: true,
      volume: "500 ml",
      calories: "20 cal/100ml",
      sugar: "4g/100ml",
      storage: "Refrigerate",
      description: "Natural coconut water, electrolyte rich.",
    },
    {
      id: 34,
      name: "Vitamin Water (500ml)",
      category: "water",
      price: 130,
      originalPrice: 160,
      rating: 4.5,
      reviews: 345,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center",
      brand: "Glacéau",
      discount: 19,
      inStock: true,
      isOrganic: false,
      volume: "500 ml",
      calories: "25 cal/100ml",
      sugar: "6g/100ml",
      storage: "Room Temp",
      description: "Vitamin enhanced water beverage.",
    },
    {
      id: 35,
      name: "Smart Water (1L)",
      category: "water",
      price: 100,
      originalPrice: 120,
      rating: 4.6,
      reviews: 432,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center",
      brand: "Glacéau",
      discount: 17,
      inStock: true,
      isOrganic: true,
      volume: "1 Liter",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Vapor distilled with electrolytes.",
    },
    {
      id: 36,
      name: "Flavored Water (500ml)",
      category: "water",
      price: 70,
      originalPrice: 90,
      rating: 4.2,
      reviews: 123,
      image:
        "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center",
      brand: "Hint",
      discount: 22,
      inStock: true,
      isOrganic: true,
      volume: "500 ml",
      calories: "0 cal/100ml",
      sugar: "0g/100ml",
      storage: "Room Temp",
      description: "Essence flavored water, no sweeteners.",
    },

    // Tea (7 items)
    {
      id: 37,
      name: "Green Tea (100 bags)",
      category: "tea",
      price: 450,
      originalPrice: 500,
      rating: 4.8,
      reviews: 765,
      image:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Lipton",
      discount: 10,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      volume: "100 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Premium green tea bags, antioxidant rich.",
    },
    {
      id: 38,
      name: "Black Tea (100 bags)",
      category: "tea",
      price: 380,
      originalPrice: 420,
      rating: 4.7,
      reviews: 654,
      image:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Twinings",
      discount: 10,
      inStock: true,
      isOrganic: false,
      volume: "100 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Classic English breakfast tea.",
    },
    {
      id: 39,
      name: "Herbal Tea (40 bags)",
      category: "tea",
      price: 320,
      originalPrice: 380,
      rating: 4.6,
      reviews: 543,
      image:
        "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop&crop=center",
      brand: "Celestial Seasonings",
      discount: 16,
      inStock: true,
      isOrganic: true,
      volume: "40 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Caffeine-free herbal tea blend.",
    },
    {
      id: 40,
      name: "Chai Tea (50 bags)",
      category: "tea",
      price: 280,
      originalPrice: 320,
      rating: 4.9,
      reviews: 432,
      image:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Taj Mahal",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "50 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Authentic Indian masala chai.",
    },
    {
      id: 41,
      name: "Matcha Green Tea (100g)",
      category: "tea",
      price: 850,
      originalPrice: 950,
      rating: 4.8,
      reviews: 321,
      image:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop&crop=center",
      brand: "Encha",
      discount: 11,
      inStock: true,
      isOrganic: true,
      volume: "100 grams",
      calories: "3 cal",
      sugar: "0g",
      storage: "Refrigerate",
      description: "Premium ceremonial grade matcha powder.",
    },
    {
      id: 42,
      name: "Earl Grey Tea (50 bags)",
      category: "tea",
      price: 350,
      originalPrice: 400,
      rating: 4.7,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop&crop=center",
      brand: "Twinings",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "50 Tea Bags",
      calories: "0 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Classic Earl Grey with bergamot.",
    },
    {
      id: 43,
      name: "Iced Tea Mix (500g)",
      category: "tea",
      price: 220,
      originalPrice: 250,
      rating: 4.4,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop&crop=center",
      brand: "Nestea",
      discount: 12,
      inStock: true,
      isOrganic: false,
      volume: "500 grams",
      calories: "90 cal/serving",
      sugar: "22g/serving",
      storage: "Room Temp",
      description: "Instant iced tea powder mix.",
    },

    // Coffee (7 items)
    {
      id: 44,
      name: "Arabica Coffee Beans (500g)",
      category: "coffee",
      price: 950,
      originalPrice: 1100,
      rating: 4.9,
      reviews: 876,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Starbucks",
      discount: 14,
      inStock: true,
      isOrganic: true,
      isFeatured: true,
      volume: "500 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Premium Arabica coffee beans.",
    },
    {
      id: 45,
      name: "Instant Coffee (200g)",
      category: "coffee",
      price: 380,
      originalPrice: 450,
      rating: 4.6,
      reviews: 765,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Nescafé",
      discount: 16,
      inStock: true,
      isOrganic: false,
      volume: "200 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Classic instant coffee powder.",
    },
    {
      id: 46,
      name: "French Roast Coffee (250g)",
      category: "coffee",
      price: 650,
      originalPrice: 750,
      rating: 4.8,
      reviews: 543,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Lavazza",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "250 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Dark French roast ground coffee.",
    },
    {
      id: 47,
      name: "Cold Brew Coffee (500ml)",
      category: "coffee",
      price: 280,
      originalPrice: 320,
      rating: 4.7,
      reviews: 432,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop&crop=center",
      brand: "Stok",
      discount: 13,
      inStock: true,
      isOrganic: false,
      volume: "500 ml",
      calories: "5 cal/100ml",
      sugar: "0g/100ml",
      storage: "Refrigerate",
      description: "Ready-to-drink cold brew coffee.",
    },
    {
      id: 48,
      name: "Coffee Pods (16 pods)",
      category: "coffee",
      price: 550,
      originalPrice: 650,
      rating: 4.5,
      reviews: 321,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Nespresso",
      discount: 15,
      inStock: true,
      isOrganic: false,
      volume: "16 Pods",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Nespresso compatible coffee pods.",
    },
    {
      id: 49,
      name: "Decaf Coffee (250g)",
      category: "coffee",
      price: 520,
      originalPrice: 580,
      rating: 4.4,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Folgers",
      discount: 10,
      inStock: true,
      isOrganic: false,
      volume: "250 grams",
      calories: "2 cal",
      sugar: "0g",
      storage: "Room Temp",
      description: "Decaffeinated ground coffee.",
    },
    {
      id: 50,
      name: "Mocha Mix (400g)",
      category: "coffee",
      price: 320,
      originalPrice: 380,
      rating: 4.6,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&crop=center",
      brand: "Swiss Miss",
      discount: 16,
      inStock: true,
      isOrganic: false,
      volume: "400 grams",
      calories: "120 cal/serving",
      sugar: "20g/serving",
      storage: "Room Temp",
      description: "Chocolate flavored coffee mix.",
    },
  ];

  // State management
  const [products] = useState(beverageProducts);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showOrganicOnly, setShowOrganicOnly] = useState(false);
  const [showSugarFreeOnly, setShowSugarFreeOnly] = useState(false);
  const [showColdOnly, setShowColdOnly] = useState(false);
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
    const matchesOrganic = !showOrganicOnly || product.isOrganic;
    const matchesSugarFree =
      !showSugarFreeOnly || parseFloat(product.sugar) === 0;
    const matchesCold = !showColdOnly || product.storage === "Refrigerate";
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return (
      matchesSearch &&
      matchesCategory &&
      matchesOrganic &&
      matchesSugarFree &&
      matchesCold &&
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
      case "sugar-low":
        return parseFloat(a.sugar) - parseFloat(b.sugar);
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
  const sugarFreeCount = products.filter(
    (p) => parseFloat(p.sugar) === 0
  ).length;

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Hero Header */}
      <div className="bg-linear-to-r from-blue-600 to-teal-500 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 flex items-center justify-center md:justify-start gap-3">
                <FaWineBottle className="text-5xl" />
                <span>Refreshing Beverages</span>
              </h1>
              <p className="text-blue-100 text-lg">
                Quench your thirst with our premium drink collection
              </p>
            </div>
            <div className="mt-6 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{totalProducts}</div>
                <div className="text-sm">Beverages</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">
                  {averageRating}
                  <FaStar className="inline ml-1 text-yellow-300" />
                </div>
                <div className="text-sm">Avg Rating</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">{sugarFreeCount}</div>
                <div className="text-sm">Sugar-Free</div>
              </div>
              <div className="text-center bg-white/20 p-3 rounded-lg">
                <div className="text-2xl font-bold">7</div>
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
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-700">
                <FaFilter /> Beverage Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">
                  Beverage Types
                </h4>
                <div className="space-y-2">
                  {beverageCategories.map((category) => (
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
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-blue-600"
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
                    <FaLeaf className="text-green-500" /> Organic Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showSugarFreeOnly}
                    onChange={(e) => setShowSugarFreeOnly(e.target.checked)}
                    className="w-5 h-5 text-green-600 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaPercentage className="text-green-600" /> Sugar-Free Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showColdOnly}
                    onChange={(e) => setShowColdOnly(e.target.checked)}
                    className="w-5 h-5 text-blue-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaIceCream className="text-blue-500" /> Cold Beverages Only
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-teal-500 rounded"
                  />
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-teal-500" /> Bulk Discount
                    Available
                  </span>
                </label>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setShowOrganicOnly(false);
                  setShowSugarFreeOnly(false);
                  setShowColdOnly(false);
                  setPriceRange([0, 1000]);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Beverage Tips */}
            <div className="mt-6 bg-linear-to-r from-blue-50 to-teal-50 rounded-xl shadow-md p-6">
              <h4 className="font-bold text-lg mb-3 text-blue-700 flex items-center gap-2">
                <FaInfoCircle /> Beverage Facts
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <FaTemperatureLow className="text-blue-500 mt-1" />
                  <span>Store cold drinks at 0-4°C</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaClock className="text-blue-500 mt-1" />
                  <span>Consume within expiry date</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-blue-500 mt-1" />
                  <span>Shake well before serving</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaUmbrellaBeach className="text-blue-500 mt-1" />
                  <span>Best served chilled</span>
                </li>
              </ul>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-700">
                  <FaShoppingCart /> Your Beverage Cart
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
                    <span className="text-blue-600">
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
                    placeholder="Search juices, sodas, coffee, tea..."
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
                    <option value="sugar-low">Low Sugar Content</option>
                  </select>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    {filteredProducts.length}
                  </span>{" "}
                  beverages found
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
                  <FaPercentage className="text-green-600" />
                  <span className="font-semibold">
                    {
                      filteredProducts.filter((p) => parseFloat(p.sugar) === 0)
                        .length
                    }
                  </span>{" "}
                  sugar-free
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <BeverageProductCard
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
                  <FaWineBottle className="inline text-gray-400 text-8xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No beverages found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setShowOrganicOnly(false);
                    setShowSugarFreeOnly(false);
                    setShowColdOnly(false);
                    setPriceRange([0, 1000]);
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
        <BeverageProductModal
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
      <div className="bg-linear-to-r from-blue-50 to-teal-50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                <FaTruck className="inline mr-2" />
                Free Delivery
              </div>
              <div className="text-gray-600 mt-2">
                On orders over ₨ 1000 within city limits
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                <FaLeaf className="inline mr-2" />
                Fresh & Organic
              </div>
              <div className="text-gray-600 mt-2">100% natural ingredients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">
                <FaBolt className="inline mr-2" />
                Instant Cooling
              </div>
              <div className="text-gray-600 mt-2">
                Cold chain maintained delivery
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

// Beverage Product Card Component
const BeverageProductCard = ({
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
      {parseFloat(product.sugar) === 0 && (
        <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
          <FaPercentage /> Sugar-Free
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
      {/* Brand & Volume */}
      <div className="flex justify-between items-center mb-1">
        <div className="text-sm text-gray-500">{product.brand}</div>
        <div className="text-sm font-semibold text-blue-600 flex items-center gap-1">
          <FaWineBottle /> {product.volume}
        </div>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-lg text-gray-800 mb-2 cursor-pointer hover:text-blue-600 line-clamp-1"
        onClick={() => setSelectedProduct(product)}
      >
        {product.name}
      </h3>

      {/* Nutrition Info */}
      <div className="flex items-center justify-between mb-3 text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Calories:</span>
          <span className="text-green-600">{product.calories}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-700">Sugar:</span>
          <span className="text-orange-600">{product.sugar}</span>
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
          {product.storage === "Refrigerate" ? (
            <FaIceCream />
          ) : (
            <FaTemperatureLow />
          )}{" "}
          {product.storage}
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold text-blue-600">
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

// Beverage Product Modal Component
const BeverageProductModal = ({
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
              {parseFloat(product.sugar) === 0 && (
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaPercentage /> Sugar-Free
                </span>
              )}
              {product.discount > 0 && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                  {product.discount}% OFF
                </span>
              )}
              {product.storage === "Refrigerate" && (
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <FaIceCream /> Serve Cold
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
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-lg mb-3 text-gray-700">
                Nutrition Facts
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Volume:</span>
                  <span className="font-semibold text-blue-600">
                    {product.volume}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Calories:</span>
                  <span className="font-semibold text-green-600">
                    {product.calories}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sugar Content:</span>
                  <span className="font-semibold text-orange-600">
                    {product.sugar}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Storage:</span>
                  <span className="font-semibold text-blue-600">
                    {product.storage}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-bold text-blue-600">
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
                  <FaBolt /> Delivered within 2-4 hours
                </div>
                <div className="flex items-center gap-2">
                  <FaTemperatureLow /> Store as: {product.storage}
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
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg"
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
                <li>• Volume: {product.volume}</li>
                <li>• Storage: {product.storage}</li>
                <li>• Organic: {product.isOrganic ? "Yes" : "No"}</li>
                <li>
                  • Sugar-Free: {parseFloat(product.sugar) === 0 ? "Yes" : "No"}
                </li>
                <li>• Return Policy: Unopened items within 7 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default BeveragesPage;
