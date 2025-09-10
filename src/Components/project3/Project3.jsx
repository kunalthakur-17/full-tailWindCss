import React from "react";

export default function Project3() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white p-5 border-gray-500 border-1 rounded-xl shadow-2xl max-w-sm text-center tracking-wide">
        <div className="mb-5">
          <img
            src="https://flowbite.com/docs/images/products/apple-watch.png"
            alt=""
          />
        </div>
        <h1 className="font-bold text-black text-left mb-3">
          Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
        </h1>

        <div className="flex justify-between items-center mb-3">
          {/* Left: Stars + Rating */}
          <div className="flex items-center gap-2">
            <div>⭐⭐⭐⭐⭐</div>
            <div className="border-2 bg-blue-400 text-white px-2 py-0.5 rounded">
              5.0
            </div>
          </div>

          {/* Right: Placeholder (icon, button, etc.) */}
          <div></div>
        </div>
        <div className="flex justify-between">
          <div className="text-black text-3xl font-bold">$599</div>
          <div className="bg-blue-600 rounded-lg py-2 px-3 text-white hover:text-amber-50 hover:bg-blue-900">
            <button>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
