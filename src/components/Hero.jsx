import React from "react";

export default function Hero(){
  return (
    <div className="max-w-7xl mx-auto px-4 mt-6">
      <div className="bg-brandBlue rounded-lg p-8 flex items-center justify-between overflow-hidden">
        <div className="text-white max-w-2xl">
          <h2 className="text-3xl font-semibold">Adidas Men Running</h2>
          <p className="text-xl font-bold mt-1">Sneakers</p>
          <p className="mt-2 text-sm opacity-90">Performance and design. Taken right to the edge.</p>
          <button className="mt-4 inline-block px-4 py-2 bg-white text-brandBlue font-semibold rounded">SHOP NOW</button>
        </div>
        <div className="hidden md:block">
          <img src="https://images.unsplash.com/photo-1600180758889-0b7f35d2c5e0?w=800&q=80&auto=format&fit=crop" alt="hero shoe" className="transform translate-x-6 max-h-40" />
        </div>
      </div>
    </div>
  );
}
