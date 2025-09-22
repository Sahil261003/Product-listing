import React, { useState } from "react";

export default function Sidebar({ products, onFilterChange, priceRange, setPriceRange }) {
  const [expandedHot, setExpandedHot] = useState(true);
  const categories = [...new Set(products.map(p => p.category))];
  const brands = ["Nike","Adidas","Vans","Siemens","All Stars"];

  return (
    <aside className="md:col-span-3 px-2">
      <div className="space-y-6 sticky top-6">
        {/* Hot Deals */}
        <div className="bg-white p-4 rounded-md card-shadow">
          <h3 className="font-semibold text-gray-700 flex justify-between items-center">
            <span>Hot Deals</span>
            <button onClick={()=>setExpandedHot(!expandedHot)} className="text-sm text-gray-400">{expandedHot ? "−" : "+"}</button>
          </h3>
          {expandedHot && (
            <ul className="mt-3 text-sm text-gray-600 space-y-2">
              {categories.map((c)=>(
                <li key={c} className="flex justify-between items-center">
                  <button onClick={()=>onFilterChange('category', c, true)} className="text-left text-sm">{c}</button>
                  <span className="text-xs text-gray-400">{Math.floor(Math.random()*120)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Prices */}
        <div className="bg-white p-4 rounded-md card-shadow">
          <h3 className="font-semibold text-gray-700">PRICES</h3>
          <div className="mt-3 text-sm text-gray-600">
            <div className="flex justify-between text-xs mb-2">
              <span>${priceRange[0].toFixed(2)}</span>
              <span>${priceRange[1].toFixed(2)}</span>
            </div>
            <input type="range" min="0" max="600" value={priceRange[0]} onChange={(e)=>setPriceRange([Number(e.target.value), priceRange[1]])} className="w-full range-track" />
            <input type="range" min="0" max="600" value={priceRange[1]} onChange={(e)=>setPriceRange([priceRange[0], Number(e.target.value)])} className="w-full range-track mt-2" />
          </div>
        </div>

        {/* Color */}
        <div className="bg-white p-4 rounded-md card-shadow">
          <h3 className="font-semibold text-gray-700">COLOR</h3>
          <div className="mt-3 flex gap-3">
            {["#3B82F6","#111827","#EF4444","#FFD166","#F472B6","#FBBF24"].map(c => (
              <button key={c} onClick={()=>onFilterChange('color', c, true)} style={{backgroundColor:c}} className="w-6 h-6 rounded-full border" aria-label={`color-${c}`}></button>
            ))}
          </div>
        </div>

        {/* Brand */}
        <div className="bg-white p-4 rounded-md card-shadow">
          <h3 className="font-semibold text-gray-700">BRAND</h3>
          <ul className="mt-3 text-sm text-gray-600 space-y-2">
            {brands.map(b => (
              <li key={b} className="flex justify-between items-center">
                <button onClick={()=>onFilterChange('brand', b, true)} className="text-left">{b}</button>
                <span className="text-xs text-gray-400">99</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-4 rounded-md card-shadow text-center">
          <button className="w-full py-2 border rounded text-sm">MORE</button>
        </div>
      </div>
    </aside>
  );
}
