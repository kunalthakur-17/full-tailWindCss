import React from "react";

export default function Project1() {
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-yellow-50 p-8 rounded-xl shadow-lg max-w-sm text-center">
          <h2 className="text-2xl font-bold text-green-600 tracking-wide mb-5">
            Pro Plan
          </h2>
          <p className=" font-normal text-green-600 leading-relaxed mb-3">
            {" "}
            Here are the biggest enterprise technology acquisitions of 2021 so
            far, in reverse chronological order.
          </p>
          <p className="text-black font-normal tracking-wide mb-3">
            {" "}
            Here are the biggest enterprise technology acquisitions of 2021 so
            far, in reverse chronological order.
          </p>
          <div className="font-bold text-4xl text-blue-500 mb-3">
            <h1>
              ₹999
              <span className="font-normal text-sm text-black">/Month</span>
            </h1>
          </div>
          <div className="text-left space-y-2">
            <ul>
              <li>✅ text</li>
              <li>✅ text</li>
              <li>✅ text</li>
            </ul>
          </div>
          <div>
            <button className="bg-blue-700 hover:bg-blue-900 p-3 font-normal text-sm text-white rounded-2xl">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
