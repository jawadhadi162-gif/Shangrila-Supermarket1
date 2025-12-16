import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "", image: "" });

  const fetchAll = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.products || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const submitCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/products", {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        image: form.image // backend uploads to cloudinary if base64 or accepts url
      });
      setForm({ name: "", description: "", price: "", category: "", image: "" });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating product");
    }
  };

  const toggleFeatured = async (id) => {
    try {
      await api.patch(`/products/${id}`);
      fetchAll();
    } catch (err) { console.error(err); }
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete product?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchAll();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Admin</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={submitCreate} className="space-y-3 border p-4 rounded bg-white">
          <h2 className="font-semibold">Create Product</h2>
          <input value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full border px-2 py-1 rounded" />
          <input value={form.price} onChange={(e)=>setForm({...form, price:e.target.value})} placeholder="Price" className="w-full border px-2 py-1 rounded" />
          <input value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})} placeholder="Category" className="w-full border px-2 py-1 rounded" />
          <textarea value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} placeholder="Description" className="w-full border px-2 py-1 rounded" />
          <input value={form.image} onChange={(e)=>setForm({...form, image:e.target.value})} placeholder="Image (base64 or URL)" className="w-full border px-2 py-1 rounded" />
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Create</button>
        </form>

        <div>
          <h2 className="mb-2 font-semibold">Products</h2>
          <div className="space-y-3">
            {products.map(p => (
              <div key={p._id} className="flex items-center justify-between border p-3 rounded bg-white">
                <div className="flex items-center gap-3">
                  <img src={p.image || "https://via.placeholder.com/80"} className="w-16 h-16 object-cover rounded" alt={p.name}/>
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-sm text-gray-600">₹{p.price} • {p.category}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleFeatured(p._id)} className="px-3 py-1 border rounded">{p.isFeatured ? "Unfeature" : "Feature"}</button>
                  <button onClick={() => deleteProduct(p._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
