import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/useCart";

// ✅ Categories (Top Section)
const categories = [
  {
    name: "Fresh Produce",
    slug: "fresh-produce",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop",
  },
  {
    name: "Dairy & Eggs",
    slug: "dairy-eggs",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop",
  },
  {
    name: "Meat & Poultry",
    slug: "meat-poultry",
    image:
      "https://images.unsplash.com/photo-1604503468505-6f8b1a0e6c7a?w=400&h=300&fit=crop",
  },
  {
    name: "Bakery",
    slug: "bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
  },
  {
    name: "Beverages",
    slug: "beverages",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
  },
  {
    name: "Snacks",
    slug: "snacks",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=300&fit=crop",
  },
  {
    name: "Frozen Foods",
    slug: "frozen-foods",
    image:
      "https://images.unsplash.com/photo-1578911372565-2c72b586e8ff?w=400&h=300&fit=crop",
  },
  {
    name: "Household",
    slug: "household",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
  },
];

// ✅ Sale Items Carousel Data
const saleItems = [
  {
    id: 1,
    title: "Summer Fruits Festival",
    description: "Fresh mangoes, berries and tropical fruits up to 40% off",
    image:
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=1200&h=500&fit=crop",
    discount: "40% OFF",
  },
  {
    id: 2,
    title: "Weekend Grocery Sale",
    description: "Stock up on essentials with amazing discounts",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=500&fit=crop",
    discount: "UP TO 30% OFF",
  },
  {
    id: 3,
    title: "Organic Products",
    description: "Healthy organic foods at special prices",
    image:
      "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1200&h=500&fit=crop",
    discount: "25% OFF",
  },
];

export default function Home() {
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  // 🟦 Carousel navigation - using useCallback to avoid infinite re-renders
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === saleItems.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? saleItems.length - 1 : prev - 1));
  };

  // Auto slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  // 🟦 Load products by category
  const loadCategoryProducts = async (slug) => {
    try {
      setIsLoading(true);
      const categoryName =
        categories.find((cat) => cat.slug === slug)?.name || "";
      setActiveCategory(categoryName);

      // Use mock data for testing
      const mockProducts = [
        {
          _id: "1",
          name: "Fresh Apples",
          price: 2.99,
          description: "Fresh organic apples",
          images: [
            "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&fit=crop",
          ],
          category: slug,
          inStock: true,
          rating: 4.5,
          discount: 10,
        },
        {
          _id: "2",
          name: "Bananas",
          price: 1.99,
          description: "Fresh bananas",
          images: [
            "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&fit=crop",
          ],
          category: slug,
          inStock: true,
          rating: 4.2,
          discount: 0,
        },
        {
          _id: "3",
          name: "Oranges",
          price: 3.49,
          description: "Sweet oranges",
          images: [
            "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&fit=crop",
          ],
          category: slug,
          inStock: true,
          rating: 4.7,
          discount: 5,
        },
        {
          _id: "4",
          name: "Grapes",
          price: 4.99,
          description: "Fresh grapes",
          images: [
            "https://images.unsplash.com/photo-1515777315835-281b94c9589f?w=400&fit=crop",
          ],
          category: slug,
          inStock: true,
          rating: 4.3,
          discount: 15,
        },
      ];

      setCategoryProducts(mockProducts);
    } catch (error) {
      console.error("Error loading category products:", error);
      setCategoryProducts([]);
      setActiveCategory("");
    } finally {
      setIsLoading(false);
    }
  };

  // 🛒 Add to cart (uses CartContext)
  const { addToCart } = useCart();

  // Clear category products
  const clearCategoryProducts = () => {
    setCategoryProducts([]);
    setActiveCategory("");
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* ------------------ HERO SECTION ------------------ */}
      <div
        className="w-full h-[60vh] md:h-[70vh] bg-cover bg-center relative flex flex-col justify-center items-start text-white px-4 md:px-12 lg:px-24"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1604719312566-8912e7067b7b?w=1920&h=700&fit=crop')",
        }}
      >
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="text-green-500">Shangrila</span> Supermarket
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Your one-stop destination for fresh groceries, household essentials,
            and premium products at unbeatable prices
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition duration-300 flex items-center gap-2">
                Shop Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </Link>
            <Link to="/categories">
              <button className="bg-white hover:bg-gray-100 text-green-700 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition duration-300">
                Browse Categories
              </button>
            </Link>
          </div>
        </div>

        {/* Features Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm py-4">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col items-center text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
                  />
                </svg>
                <span className="font-semibold">Free Delivery</span>
                <span className="text-sm text-gray-600">Over $50</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span className="font-semibold">Quality Guarantee</span>
                <span className="text-sm text-gray-600">Fresh Products</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-semibold">24/7 Support</span>
                <span className="text-sm text-gray-600">Online Orders</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <span className="font-semibold">Best Prices</span>
                <span className="text-sm text-gray-600">Price Match</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="container mx-auto px-4 py-8">
        {/* ------------------ SALE CAROUSEL SECTION ------------------ */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Today's Best Deals
            </h2>
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
                aria-label="Previous slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
                aria-label="Next slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
            {saleItems.map((item, index) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-black/70 to-transparent flex items-center">
                    <div className="text-white p-8 md:p-12 max-w-lg">
                      <div className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                        {item.discount}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-3">
                        {item.title}
                      </h3>
                      <p className="text-lg mb-6">{item.description}</p>
                      <Link to="/products">
                        <button className="bg-white hover:bg-gray-100 text-black px-6 py-3 rounded-lg font-semibold">
                          Shop Sale Items
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {saleItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === currentSlide ? "bg-white" : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ------------------ CATEGORY SECTION ------------------ */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Shop by Category
            </h2>
            <Link
              to="/categories"
              className="text-green-600 font-semibold hover:text-green-700 flex items-center gap-1"
            >
              View All
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                onClick={() => loadCategoryProducts(cat.slug)}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=Category+Image";
                    }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-gray-800">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Shop now</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------ CATEGORY PRODUCTS ------------------ */}
        {categoryProducts.length > 0 && (
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-800">
                  {activeCategory} Products
                </h2>
                <button
                  onClick={clearCategoryProducts}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Clear
                </button>
              </div>
              {isLoading && (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-600"></div>
                  <span className="ml-2 text-gray-600">Loading...</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categoryProducts.map((product) => {
                const safeProduct = {
                  _id: product._id || product.id || `product-${Math.random()}`,
                  name: product.name || "Unnamed Product",
                  price: product.price || 0,
                  description: product.description || "",
                  images: product.images || [],
                  category: product.category || "uncategorized",
                  inStock:
                    product.inStock !== undefined ? product.inStock : true,
                  rating: product.rating || 0,
                  discount: product.discount || 0,
                };

                return (
                  <ProductCard
                    key={safeProduct._id}
                    product={safeProduct}
                    onAdd={(prod) => {
                      addToCart(prod, 1);
                      alert("Added to cart");
                    }}
                  />
                );
              })}
            </div>

            <div className="text-center mt-8">
              <Link to="/products">
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold transition duration-300">
                  View All Products
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* ------------------ FEATURED PRODUCTS ------------------ */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white rounded-xl shadow-md p-4">
                <div className="h-48 bg-gray-200 rounded-lg mb-4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                <div className="mt-4 h-10 bg-gray-200 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------ TESTIMONIALS ------------------ */}
        <div className="mb-12 bg-linear-to-r from-green-50 to-emerald-50 rounded-2xl p-6 md:p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Shangrila has the freshest produce in town! Their online
                delivery is fast and reliable."
              </p>
              <div className="font-semibold">- Sarah M.</div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Best prices and quality. I do all my weekly grocery shopping
                here now!"
              </p>
              <div className="font-semibold">- Ahmed R.</div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Love the organic section! So many healthy options for my
                family."
              </p>
              <div className="font-semibold">- Maria K.</div>
            </div>
          </div>
        </div>

        {/* ------------------ NEWSLETTER ------------------ */}
        <div className="bg-linear-to-r from-green-600 to-emerald-600 rounded-2xl p-6 md:p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-6 max-w-2xl mx-auto text-lg">
            Subscribe to our newsletter for exclusive deals, new arrivals, and
            special offers delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="grow px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-white hover:bg-gray-100 text-green-700 px-6 py-3 rounded-lg font-semibold transition duration-300">
              Subscribe
            </button>
          </div>
          <p className="text-sm mt-4 text-green-100">
            By subscribing, you agree to our Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
