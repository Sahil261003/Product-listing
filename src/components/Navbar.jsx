import React, { useState } from "react";

export default function Navbar() {
  const menuItems = ["HOME", "BAG", "SNEAKERS", "BELT", "CONTACT"];
  const [active, setActive] = useState("HOME");

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* left logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brandBlue rounded-full flex items-center justify-center text-white font-bold">E</div>
            <span className="font-semibold">E-Comm</span>
          </div>

          {/* center menu: single row, equal width */}
          <div className="flex flex-1 justify-center mx-8">
            <div className="w-full max-w-3xl">
              <div className="flex gap-3">
                {menuItems.map(item => (
                  <button
                    key={item}
                    onClick={() => setActive(item)}
                    className={`flex-1 max-w-[120px] py-2 border rounded text-sm font-medium transition
                      ${active === item ? "bg-brandBlue text-white" : "bg-white text-black"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* right controls */}
          <div className="flex items-center gap-4 text-sm">
            <div className="hidden sm:flex items-center gap-2 text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1 2h11M7 13l1 2M16 21a2 2 0 100-4 2 2 0 000 4z" /></svg>
              <span>Items</span>
              <span className="font-bold">$0.00</span>
            </div>
            <button className="px-3 py-1 border rounded text-sm bg-white">Login</button>
          </div>
        </div>
      </div>
    </header>
  );
}
