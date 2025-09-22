import React from "react";

export default function Footer() {
  return (
    <footer className="mt-8 bg-footerBlue">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brandBlue rounded-full text-white flex items-center justify-center">E</div>
              <div className="font-semibold">E-Comm</div>
            </div>
            <p className="text-xs text-slate-700">High quality products shipped worldwide. Safe payments and fast delivery.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Information</h4>
            <ul className="space-y-1 text-xs text-slate-800">
              <li>About Us</li>
              <li>Information</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Service</h4>
            <ul className="space-y-1 text-xs text-slate-800">
              <li>About Us</li>
              <li>Information</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Contact Us</h4>
            <p className="text-xs">E-Comm, 4578 Marmora Road, Glasgow DO4 89GR</p>
            <div className="flex gap-2 mt-3">
              <div className="w-6 h-6 bg-white rounded-full"></div>
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
