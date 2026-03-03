"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(""); // Image URL state
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({ 
        name, 
        price: parseFloat(price), 
        stock: parseInt(stock),
        image // Image URL bhej rahe hain
      }),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      alert("Product pic ke sath add ho gaya!");
      router.push("/dashboard");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-white shadow-lg rounded-xl mt-10">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">Naya Product Details</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Product Name" className="w-full p-2 border rounded" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="number" placeholder="Price (Rs.)" className="w-full p-2 border rounded" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="number" placeholder="Stock" className="w-full p-2 border rounded" value={stock} onChange={(e) => setStock(e.target.value)} required />
        
        {/* Image URL Input */}
        <input 
          type="text" 
          placeholder="Paste Image URL here (e.g. https://...)" 
          className="w-full p-2 border border-blue-300 rounded bg-blue-50" 
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
        />
        
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">
          Save Product
        </button>
      </form>
    </div>
  );
}