import React from "react";

export default function SortBar({ totalItems=0, onSortChange, onShowChange, show }) {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-4">
      <div className="bg-white p-3 rounded-md flex items-center justify-between gap-4">
        <div className="text-sm text-gray-600">{totalItems} Items</div>

        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Sort By</label>
          <select onChange={(e)=>onSortChange?.(e.target.value)} className="border rounded p-2 text-sm">
            <option value="">Name</option>
            <option value="price_low">Price: Low</option>
            <option value="price_high">Price: High</option>
            <option value="popularity">Popularity</option>
          </select>

          <label className="text-sm text-gray-600">Show</label>
          <select value={show} onChange={(e)=>onShowChange?.(Number(e.target.value))} className="border rounded p-2 text-sm">
            <option value={6}>6</option>
            <option value={12}>12</option>
            <option value={24}>24</option>
          </select>

          <div className="hidden sm:flex items-center gap-2 text-gray-400">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 3h18v4H3zM3 10h18v4H3zM3 17h18v4H3z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
