// src/pages/ReviewDetail.jsx
import { useParams } from "react-router-dom";

export default function ReviewDetail() {
  const { id } = useParams();
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const review = reviews.find((r) => r.id.toString() === id);

  if (!review) return <p className="p-6">Review not found.</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Review Detail</h2>
      <p className="text-gray-700">{review.text}</p>
    </div>
  );
}