import { useNavigate } from "react-router-dom"

export default function BackButton() {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(-1)}
      className="mb-6 rounded border px-4 py-2 hover:bg-gray-100"
    >
      ← Back
    </button>
  )
}
