import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/authContext";

import NavBar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import AllProducts from "./pages/all-products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import FruitsVegetables from "./pages/fruits-vegetables";
import MeatPoultry from "./pages/meat-poultry";
import Beverages from "./pages/beverages";
import Household from "./pages/household";
import { CartProvider } from "./context/CartContext";
import { SearchProvider } from "./context/SearchContext";
import Bakery from "./pages/bakery";
import Snacks from "./pages/Snacks";
import PersonalCare from "./pages/Personal-Care";

export default function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <NavBar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/all-products" element={<AllProducts />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/admin" element={<Admin />} />
                <Route
                  path="/category/fruits-vegetables"
                  element={<FruitsVegetables />}
                />
                <Route
                  path="/category/meat-poultry"
                  element={<MeatPoultry />}
                />
                <Route path="/category/beverages" element={<Beverages />} />
                <Route path="/category/household" element={<Household />} />
                <Route path="/category/bakery" element={<Bakery />} />
                <Route path="/category/snacks" element={<Snacks />} />
                <Route
                  path="/category/personal-care"
                  element={<PersonalCare />}
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </SearchProvider>
    </AuthProvider>
  );
}
