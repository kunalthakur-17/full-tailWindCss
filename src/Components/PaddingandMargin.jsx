import React from "react";

export default function PaddingandMargin() {
  return (
    <div className="space-y-4">
      <p className="p-5 bg-amber-950 text-2xl text-white">
        Padding all sides (p-5)
      </p>
      <p className="pt-5 bg-black text-2xl text-white">
        Padding top only (pt-5)
      </p>
      <p className="pl-5 bg-blue-950 text-2xl text-white">
        Padding left only (pl-5)
      </p>
      <p className="pr-5 bg-green-900 text-2xl text-white">
        Padding right only (pr-5)
      </p>
      <p className="pb-5 bg-red-900 text-2xl text-white">
        Padding bottom only (pb-5)
      </p>

      <p className="m-5 p-5 bg-purple-900 text-2xl text-white">
        Margin all sides (m-5)
      </p>
      <p className="mt-5 p-5 bg-pink-900 text-2xl text-white">
        Margin top only (mt-5)
      </p>
      <p className="mb-5 p-5 bg-teal-900 text-2xl text-white">
        Margin bottom only (mb-5)
      </p>
      <p className="ml-5 p-5 bg-orange-900 text-2xl text-white">
        Margin left only (ml-5)
      </p>
      <p className="mr-5 p-5 bg-yellow-900 text-2xl text-white">
        Margin right only (mr-5)
      </p>
    </div>
  );
}
