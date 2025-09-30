import React, { useEffect, useState } from "react";
import axios from "axios";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    college: "",
    reviewer: "",
    rating: 1,
    comment: "",
  });

  const fetchReviews = async () => {
    try {
      const res = await axios.get("https://aspire-backend-2-hs4x.onrender.com/api/reviews");
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddReview = async () => {
    try {
      const res = await axios.post("https://aspire-backend-2-hs4x.onrender.com/api/reviews", newReview);
      setReviews([...reviews, res.data]);
      setNewReview({ college: "", reviewer: "", rating: 1, comment: "" });
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">College Reviews</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div key={review._id} className="border rounded-lg p-5 shadow-md bg-white hover:shadow-xl transition transform hover:-translate-y-1">
            <h3 className="font-bold text-lg mb-1">{review.college}</h3>
            <p className="text-sm text-gray-600 mb-2">By: {review.reviewer}</p>
            <p className="text-yellow-400 mb-2">{"⭐".repeat(review.rating)}</p>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          onClick={() => setShowForm(true)}
        >
          Add a Review
        </button>
      </div>

      {/* Popup Form */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-2xl font-bold mb-4">New Review</h2>
            <input
              type="text"
              name="college"
              placeholder="College Name"
              value={newReview.college}
              onChange={handleInputChange}
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              type="text"
              name="reviewer"
              placeholder="Reviewer Name"
              value={newReview.reviewer}
              onChange={handleInputChange}
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              type="number"
              name="rating"
              min="1"
              max="5"
              placeholder="Rating"
              value={newReview.rating}
              onChange={handleInputChange}
              className="w-full mb-3 p-2 border rounded"
            />
            <textarea
              name="comment"
              placeholder="Comment"
              value={newReview.comment}
              onChange={handleInputChange}
              className="w-full mb-3 p-2 border rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleAddReview}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
