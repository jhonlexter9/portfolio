import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(Array.isArray(saved) ? saved : []);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newReview = { id: Date.now(), text };

    setReviews((prevReviews) => {
      const updated = [...prevReviews, newReview];
      localStorage.setItem("reviews", JSON.stringify(updated));
      return updated;
    });

    setText("");
  };

  return (
    <section className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-sky-400 to-white bg-clip-text text-transparent">
          Reviews
        </h2>

       
        <form
          onSubmit={handleSubmit}
          className="flex gap-3 mb-10 bg-gray-900 p-4 rounded-lg shadow-lg"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 p-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="Write a review..."
          />
          <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-md font-semibold transition">
            Submit
          </button>
        </form>


        <div className="space-y-6">
          {reviews.length === 0 ? (
            <p className="text-gray-400 text-center">No reviews yet.</p>
          ) : (
            reviews.map((r) => (
              <div
                key={r.id}
                className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700 hover:scale-[1.02] transform transition"
              >
                <p className="text-gray-300 text-lg">{r.text}</p>
                <span className="block text-sm text-gray-500 mt-2">
                  Posted on {new Date(r.id).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}