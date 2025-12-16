import React, { useState } from "react";
import Recommended from "../components/Recommended";
import InvoiceModal from "../components/InvoiceModal";
import { useCart } from "../context/useCart";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, cartTotal, clearCart } =
    useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showInvoice, setShowInvoice] = useState(false);
  const [loading, setLoading] = useState(false);
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [invoiceTotal, setInvoiceTotal] = useState(0);

  const total =
    cartTotal ||
    cart.reduce((s, it) => s + (it.price || 0) * (it.quantity || 0), 0);

  const handleCheckout = async () => {
    if (!user) {
      alert("Please log in to checkout");
      navigate("/login");
      return;
    }

    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);
    try {
      // Call backend to create order
      const orderData = {
        items: cart.map((it) => ({
          productId: it.id || it._id,
          quantity: it.quantity,
          price: it.price,
        })),
        total: total,
      };

      await api.post("/orders", orderData);

      // Snapshot invoice data so modal doesn't depend on cart state
      setInvoiceItems(cart.map((it) => ({ ...it })));
      setInvoiceTotal(total);

      // Show invoice modal
      setShowInvoice(true);

      // Clear cart after showing invoice
      setTimeout(() => {
        clearCart();
      }, 500);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4">
        {(!cart || cart.length === 0) && <p>Your cart is empty.</p>}
        {cart &&
          cart.map((it) => (
            <div
              key={it.id ?? it._id}
              className="flex items-center gap-4 border p-3 rounded bg-white"
            >
              <img
                src={it.image || "https://via.placeholder.com/150"}
                alt={it.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <div className="font-semibold">{it.name}</div>
                <div className="text-sm text-gray-600">₨ {it.price}</div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={it.quantity}
                  onChange={(e) => {
                    const newQty = Math.max(1, Number(e.target.value) || 1);
                    const change = newQty - (it.quantity || 0);
                    updateCartQuantity(it.id ?? it._id, change);
                  }}
                  className="w-20 border rounded px-2 py-1"
                />
                <button
                  onClick={() => removeFromCart(it.id ?? it._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Total + Checkout */}
      <div className="mt-6 text-right">
        <div className="text-lg font-semibold">
          Total: ₨ {total.toFixed ? total.toFixed(2) : total}
        </div>
        <button
          onClick={handleCheckout}
          disabled={loading || !cart || cart.length === 0}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : !user ? "Login to Checkout" : "Checkout"}
        </button>
        <InvoiceModal
          isOpen={showInvoice}
          onClose={() => setShowInvoice(false)}
          items={invoiceItems}
          total={invoiceTotal}
        />
      </div>

      {/* ⭐ Recommended Products Section After Cart */}
      <div className="mt-10">
        <Recommended />
      </div>
    </div>
  );
}
