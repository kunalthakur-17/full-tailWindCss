import React from "react";

export default function Project2() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white border-2 border-gray-300  p-8 rounded-xl shadow-lg max-w-sm w-full text-center">
        {/* Top right icon or menu */}
        <div className="text-right text-black text-3xl mb-3">---</div>

        {/* Profile Image */}
        <div className="h-40 w-40 mx-auto mb-3">
          <img
            src="https://flowbite.com/docs/images/people/profile-picture-3.jpg"
            alt="profile"
            className="rounded-full h-full w-full object-cover shadow-md"
          />
        </div>

        {/* Name */}
        <h1 className="text-black text-2xl font-semibold mb-1">Bonnie Green</h1>
        {/* Title */}
        <p className="text-black text-sm mb-5">Visual Designer</p>

        {/* Buttons */}
        <div className="flex justify-around gap-4">
          <button className="flex-1  py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-700 transition">
            Add Friend
          </button>
          <button className="flex-1  py-2 border-gray-600 border-1 rounded-lg bg-white text-black hover:bg-gray-700 transition hover:text-white">
            Cancel Request
          </button>
        </div>
      </div>
    </div>
  );
}
