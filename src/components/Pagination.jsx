import React from "react";

export default function Pagination({ totalItems=1, pageSize=12, currentPage=1, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const pages = Array.from({length: totalPages}, (_,i)=>i+1);

  return (
    <div className="max-w-7xl mx-auto px-4 mt-6">
      <div className="bg-white p-4 rounded-md flex items-center justify-center gap-3">
        {pages.map(p => (
          <button key={p} onClick={()=>onPageChange?.(p)} className={`w-9 h-9 rounded ${currentPage===p ? "bg-brandBlue text-white" : "border text-gray-700"}`}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
