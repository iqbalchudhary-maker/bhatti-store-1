"use client";
import { useEffect, useState } from "react";
import Link from "next/link"; // Link import kiya hai

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image?: string;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    "https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&w=1200",
    "https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&w=1200",
    "https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&w=1200",
    "https://images.pexels.com/photos/3965548/pexels-photo-3965548.jpeg?auto=compress&w=1200",
    "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&w=1200"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const fetchProducts = () => {
    fetch("/api/products").then(res => res.json()).then(data => setProducts(data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return alert("Out of Stock!");
    const countInCart = cart.filter(item => item.id === product.id).length;
    if (countInCart >= product.stock) return alert("Stock khatam ho gaya hai!");
    setCart([...cart, product]);
  };

  const handleWhatsAppCheckout = async () => {
    if (cart.length === 0) return alert("Aapka cart khali hai!");
    try {
      for (const item of cart) {
        await fetch("/api/products/update-stock", {
          method: "PATCH",
          body: JSON.stringify({ id: item.id, newStock: item.stock - 1 }),
          headers: { "Content-Type": "application/json" }
        });
      }

      const itemsList = cart.map(item => `- ${item.name} (Rs. ${item.price})`).join("\n");
      const totalPrice = cart.reduce((total, item) => total + item.price, 0);
      const message = `Assalam o Alaikum! Mein ye items order karna chahta hoon:\n\n${itemsList}\n\n*Total Amount: Rs. ${totalPrice}*\n\nOrder confirm karein!`;
      
      const whatsappUrl = `https://wa.me/923454776617?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");

      setCart([]);
      fetchProducts();
      alert("Order Confirm ho gaya aur stock update ho gaya!");
    } catch (error) {
      alert("Stock update karne mein masla aya!");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-blue-700 italic">BHATTI STORE</h1>
          
          <div className="hidden md:flex space-x-8 font-bold text-gray-700 items-center">
            <a href="#" className="text-blue-600 border-b-2 border-blue-600">Home</a>
            <a href="#" className="hover:text-blue-600 transition">Products</a>
            
            {/* Admin Panel Link Added Here */}
            <Link href="/dashboard" className="hover:text-blue-600 transition flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Admin
            </Link>

            <div 
              onClick={handleWhatsAppCheckout}
              className="relative cursor-pointer bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition flex items-center gap-2"
            >
              <span className="font-bold">Cart</span>
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                {cart.length}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Banner */}
      <div className="relative h-[300px] md:h-[500px] w-full overflow-hidden mb-12 shadow-inner">
        <img src={banners[currentBanner]} className="w-full h-full object-cover transition-opacity duration-1000" />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
          <h2 className="text-white text-4xl md:text-7xl font-black uppercase text-center tracking-tighter">
            Bari Eid <br/> <span className="text-blue-400">Big Sale!</span>
          </h2>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-l-8 border-blue-600 pl-4 uppercase">Latest Arrivals</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div key={p.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
              <div className="h-72 overflow-hidden relative">
                <img src={p.image || "https://via.placeholder.com/300"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                {p.stock <= 0 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="bg-white text-black px-4 py-1 rounded-full text-xs font-black">OUT OF STOCK</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 uppercase truncate">{p.name}</h3>
                <p className="text-blue-600 text-2xl font-black mt-2">Rs. {p.price.toLocaleString()}</p>
                <p className="text-gray-400 text-xs mt-1 italic">Stock: {p.stock} units left</p>
                <button 
                  onClick={() => addToCart(p)}
                  disabled={p.stock <= 0}
                  className={`w-full mt-6 py-4 rounded-2xl font-black transition-all ${
                    p.stock > 0 ? 'bg-blue-600 hover:bg-black text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {p.stock > 0 ? "ADD TO CART" : "SOLD OUT"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white mt-20 pt-20 pb-10 rounded-t-[50px] border-t border-gray-800">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      
      {/* Brand Section */}
      <div className="col-span-1 md:col-span-1">
        <h1 className="text-3xl font-black text-blue-600 italic mb-4 tracking-tighter">
          BHATTI<span className="text-white">STORE</span>
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          Pakistan's premium destination for quality products. We bring the best to your doorstep with speed and trust.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-lg font-bold mb-6 text-white">Shop Categories</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Electronics</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Fashion & Apparel</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Home Essentials</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Daily Deals</li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h4 className="text-lg font-bold mb-6 text-white">Customer Care</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Track Order</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Shipping Policy</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">Refund Policy</li>
          <li className="hover:text-blue-500 transition-colors cursor-pointer">FAQs</li>
        </ul>
      </div>

      {/* Contact & Newsletter */}
      <div>
        <h4 className="text-lg font-bold mb-6 text-white">Newsletter</h4>
        <div className="relative group">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-xl text-sm outline-none focus:border-blue-600 transition-all"
          />
          <button className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition-all active:scale-95">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    {/* Bottom Section */}
    <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-gray-600 text-[10px] md:text-xs tracking-widest uppercase">
        © 2026 BHATTI STORE | DEVELOPED BY <span className="text-gray-400 font-bold">ABBAS BHATTI</span>
      </div>
      
      {/* Social Icons Placeholder */}
      <div className="flex gap-6">
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
          <span className="text-[10px]">FB</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
          <span className="text-[10px]">IG</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
          <span className="text-[10px]">WA</span>
        </div>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
}