import React from "react";
import { FaStar } from "react-icons/fa";

export default function CollegeCard({ college, isFavorite, onFav }) {
  return (
    <div className="border rounded-lg p-5 shadow-md bg-white hover:shadow-xl transition transform hover:-translate-y-1">
      <h3 className="font-bold text-lg mb-1 text-gray-900">{college.name}</h3>
      <p className="text-sm text-gray-700 mb-2">
        {college.location} — {college.course}
      </p>
      <p className="mt-2 font-semibold text-gray-800">Fee: ₹{college.fee}</p>

      <button
        onClick={() => onFav(college)}
        className={`mt-4 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-semibold transition
          ${isFavorite ? "bg-green-400 hover:bg-green-500" : "bg-yellow-400 hover:bg-yellow-500"}`}
      >
        <FaStar className={`${isFavorite ? "text-white" : "text-gray-800"}`} />
        {isFavorite ? "Added to Favorites" : "⭐ Add to Favorites"}
      </button>
    </div>
  );
}
