"use client";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 16 mein params ko 'use' hook se resolve karna parta hai
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    stock: 0,
    image: ""
  });

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      // Is ID wala product dhoondein
      const product = data.find((p: any) => p.id === id);
      
      if (product) {
        setFormData({
          name: product.name,
          price: product.price,
          stock: product.stock,
          image: product.image || ""
        });
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products/update-stock", {
      method: "PATCH",
      body: JSON.stringify({ id, ...formData, newStock: formData.stock }),
      headers: { "Content-Type": "application/json" }
    });

    if (res.ok) {
      alert("Mubarak ho! Product update ho gaya.");
      router.push("/dashboard");
    } else {
      alert("Update fail ho gaya.");
    }
  };

  if (loading) return <div className="p-20 text-center font-bold">Loading Product Data...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <div className="max-w-xl w-full bg-white p-8 rounded-3xl shadow-xl border">
        <h1 className="text-2xl font-black mb-6 text-blue-700 italic uppercase">Edit Product</h1>
        <form onSubmit={handleUpdate} className="space-y-4">
          <input 
            className="w-full border-2 p-4 rounded-2xl font-bold" 
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input 
            type="number" 
            className="w-full border-2 p-4 rounded-2xl font-bold" 
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
          />
          <input 
            type="number" 
            className="w-full border-2 p-4 rounded-2xl font-bold" 
            placeholder="Stock"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
          />
          <input 
            className="w-full border-2 p-4 rounded-2xl font-bold" 
            placeholder="Image URL"
            value={formData.image}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
          />
          <div className="flex gap-4 mt-4">
            <button type="submit" className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg">UPDATE</button>
            <button type="button" onClick={() => router.push('/dashboard')} className="flex-1 bg-gray-200 py-4 rounded-2xl font-black">CANCEL</button>
          </div>
        </form>
      </div>
    </div>
  );
}