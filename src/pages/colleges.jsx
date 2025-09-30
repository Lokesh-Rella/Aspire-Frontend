import React, { useEffect, useState } from "react";
import CollegeCard from "../components/collegeCard";
import axios from "axios";

const Colleges = () => {
  const [colleges, setColleges] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [locationFilter, setLocationFilter] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  // Fetch colleges
  const fetchColleges = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://aspire-backend-2-hs4x.onrender.com/api/colleges"
      );
      setColleges(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch colleges. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch favorites
  const fetchFavorites = async () => {
    try {
      const res = await axios.get(
        "https://aspire-backend-2-hs4x.onrender.com/api/favorites"
      );
      const favIds = res.data.map((f) => f.collegeId._id);
      setFavorites(favIds);
    } catch (err) {
      console.error(err);
    }
  };

  // Add to favorites
  const handleAddFavorite = async (college) => {
    try {
      if (favorites.includes(college._id)) {
        alert(`${college.name} is already in favorites`);
        return;
      }
      const res = await axios.post(
        "https://aspire-backend-2-hs4x.onrender.com/api/favorites",
        {
          collegeId: college._id,
          name: college.name,
          location: college.location,
          course: college.course,
          fee: college.fee,
        }
      );
      setFavorites((prev) => [...prev, college._id]);
      alert(`${college.name} added to favorites!`);
    } catch (err) {
      console.error(err);
      alert("Failed to add to favorites.");
    }
  };

  useEffect(() => {
    fetchColleges();
    fetchFavorites();
  }, []);

  // Filtered & sorted colleges
  const filteredColleges = colleges
    .filter((c) => !locationFilter || c.location === locationFilter)
    .filter((c) => !courseFilter || c.course === courseFilter)
    .filter(
      (c) =>
        (!minFee || c.fee >= parseInt(minFee)) &&
        (!maxFee || c.fee <= parseInt(maxFee))
    )
    .filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") return a.fee - b.fee;
      if (sortOrder === "desc") return b.fee - a.fee;
      return 0;
    });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Colleges Dashboard
      </h1>

      {/* Filters & Search */}
      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <select
          className="border rounded px-3 py-2"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
        </select>

        <select
          className="border rounded px-3 py-2"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="">All Courses</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="MBA">MBA</option>
        </select>

        <input
          type="number"
          placeholder="Min Fee"
          className="border rounded px-3 py-2 w-24"
          value={minFee}
          onChange={(e) => setMinFee(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Fee"
          className="border rounded px-3 py-2 w-24"
          value={maxFee}
          onChange={(e) => setMaxFee(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search by name..."
          className="border rounded px-3 py-2 flex-1 min-w-[200px]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          className="border rounded px-3 py-2"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort by Fee</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {loading && <p className="text-center text-gray-500">Loading colleges...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredColleges.map((college) => (
            <CollegeCard
              key={college._id}
              college={college}
              isFavorite={favorites.includes(college._id)}
              onFav={() => handleAddFavorite(college)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Colleges;
