import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get(
        "https://aspire-backend-2-hs4x.onrender.com/api/favorites"
      );
      setFavorites(res.data); // each favorite now contains full college details
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveFavorite = async (fav) => {
    try {
      await axios.delete(
        `https://aspire-backend-2-hs4x.onrender.com/api/favorites/${fav._id}`
      );
      setFavorites(favorites.filter(f => f._id !== fav._id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
        Your Favorite Colleges
      </h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No favorites added yet. Start exploring colleges!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((fav) => (
            <div
              key={fav._id}
              className="relative border rounded-xl p-5 shadow-lg bg-white hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-xl text-gray-900">{fav.name}</h3>
                <button
                  onClick={() => handleRemoveFavorite(fav)}
                  className="text-red-500 hover:text-red-700 p-2 rounded-full transition"
                  title="Remove from Favorites"
                >
                  <FaTrash size={18} />
                </button>
              </div>

              <p className="text-gray-700">{fav.location} — {fav.course}</p>
              <p className="text-gray-800 font-semibold mt-2">Fee: ₹{fav.fee}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
