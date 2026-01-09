import { useNavigate } from "react-router-dom";

export default function BackButton({ label = "Back" }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition"
    >
      ← {label}
    </button>
  );
}
