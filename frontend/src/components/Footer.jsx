import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCreditCard,
  FaTruck,
  FaShieldAlt,
  FaRecycle,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const paymentMethods = [
    { name: "Visa", icon: "💳" },
    { name: "MasterCard", icon: "💳" },
    { name: "PayPal", icon: "P" },
    { name: "Apple Pay", icon: "🍎" },
    { name: "Google Pay", icon: "G" },
    { name: "Cash on Delivery", icon: "💰" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "Weekly Deals", path: "/deals" },
    { name: "New Arrivals", path: "/new" },
    { name: "Best Sellers", path: "/bestsellers" },
  ];

  const customerService = [
    { name: "My Account", path: "/account" },
    { name: "Order Tracking", path: "/track" },
    { name: "FAQ", path: "/faq" },
    { name: "Shipping Policy", path: "/shipping" },
    { name: "Return Policy", path: "/returns" },
    { name: "Contact Us", path: "/contact" },
  ];

  const companyInfo = [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Store Locator", path: "/stores" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Blog", path: "/blog" },
  ];

  const socialMedia = [
    { icon: <FaFacebookF />, name: "Facebook", url: "#" },
    { icon: <FaTwitter />, name: "Twitter", url: "#" },
    { icon: <FaInstagram />, name: "Instagram", url: "#" },
    { icon: <FaLinkedinIn />, name: "LinkedIn", url: "#" },
    { icon: <FaYoutube />, name: "YouTube", url: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Section - Features */}
      <div className="bg-green-700 py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center justify-center gap-3">
              <FaTruck className="text-2xl" />
              <div>
                <h4 className="font-bold">Free Delivery</h4>
                <p className="text-sm">On orders above $50</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaShieldAlt className="text-2xl" />
              <div>
                <h4 className="font-bold">Quality Guarantee</h4>
                <p className="text-sm">Freshness Assured</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaCreditCard className="text-2xl" />
              <div>
                <h4 className="font-bold">Secure Payment</h4>
                <p className="text-sm">100% Secure</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaRecycle className="text-2xl" />
              <div>
                <h4 className="font-bold">Easy Returns</h4>
                <p className="text-sm">30-Day Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2">
                  <span className="text-green-400">Shangrila</span> Supermarket
                </h2>
                <p className="text-gray-300">
                  Your trusted partner for fresh groceries, quality products,
                  and exceptional service since 2005.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-green-400 mt-1" />
                  <div>
                    <h4 className="font-semibold">Store Locations</h4>
                    <p className="text-gray-300 text-sm">
                      123 Grocery Street, Food City, FC 12345
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-green-400" />
                  <div>
                    <h4 className="font-semibold">24/7 Support</h4>
                    <p className="text-gray-300 text-sm">(123) 456-7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-green-400" />
                  <div>
                    <h4 className="font-semibold">Email Us</h4>
                    <p className="text-gray-300 text-sm">
                      support@shangrilamarket.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 pb-2 border-b border-gray-700">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-green-400 transition duration-300 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-xl font-bold mb-6 pb-2 border-b border-gray-700">
                Customer Service
              </h3>
              <ul className="space-y-3">
                {customerService.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-green-400 transition duration-300 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Info */}
            <div>
              <h3 className="text-xl font-bold mb-6 pb-2 border-b border-gray-700">
                Company
              </h3>
              <ul className="space-y-3">
                {companyInfo.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-green-400 transition duration-300 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Subscribe to Our Newsletter
                </h3>
                <p className="text-gray-300">Get exclusive deals and updates</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-500 flex-1 sm:w-64"
                />
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="font-semibold mb-3">We Accept</h4>
              <div className="flex flex-wrap gap-3">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 bg-gray-700 rounded-lg flex items-center gap-2"
                  >
                    <span>{method.icon}</span>
                    <span className="text-sm">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Download App */}
            <div className="text-center md:text-right">
              <h4 className="font-semibold mb-3">Download Our App</h4>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2 transition duration-300">
                  <span className="text-2xl">📱</span>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2 transition duration-300">
                  <span className="text-2xl">📱</span>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                &copy; {currentYear} Shangrila Supermarket. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-white text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-white text-sm"
              >
                Terms of Service
              </Link>
              <Link
                to="/sitemap"
                className="text-gray-400 hover:text-white text-sm"
              >
                Sitemap
              </Link>
              <Link
                to="/accessibility"
                className="text-gray-400 hover:text-white text-sm"
              >
                Accessibility
              </Link>
            </div>
          </div>

          {/* Certifications */}
          {/* <div className="mt-4 pt-4 border-t border-gray-800">
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="text-green-400 font-bold">USDA</div>
                <div className="text-xs text-gray-400">Certified Organic</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-bold">ISO 9001</div>
                <div className="text-xs text-gray-400">Quality Certified</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-bold">SafeFood</div>
                <div className="text-xs text-gray-400">Safety Certified</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-bold">Eco-Friendly</div>
                <div className="text-xs text-gray-400">
                  Sustainable Practices
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
