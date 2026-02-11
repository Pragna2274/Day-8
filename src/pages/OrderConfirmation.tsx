import { useLocation, useNavigate } from "react-router-dom"
import BackButton from "../components/common/BackButton"

export default function OrderConfirmation() {
  const location = useLocation()
  const navigate = useNavigate()

  const order = location.state

  if (!order) {
    return (
      <div className="p-10">
        <BackButton />
        <p>No order found.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <BackButton />

      <h1 className="mb-6 text-2xl font-bold text-green-600">
        Order Confirmed 🎉
      </h1>

      <div className="mb-6 rounded border p-4 bg-gray-50">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>Date:</strong> {order.date}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
      </div>

      <h2 className="mb-4 text-xl font-semibold">Ordered Items</h2>

      {order.items.map((item: any) => (
        <div
          key={item.id}
          className="mb-4 flex items-center gap-6 rounded border p-4"
        >
          <img
            src={item.image}
            className="h-20 w-20 object-contain"
          />

          <div className="flex-1">
            <p className="font-medium">{item.title}</p>
            <p>Quantity: {item.quantity}</p>
          </div>

          <p className="font-bold">
            ₹{(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      ))}

      <div className="mt-6 rounded border p-4">
        <h2 className="mb-2 font-semibold">Shipping Details</h2>
        <p>{order.shipping.fullName}</p>
        <p>{order.shipping.address}</p>
        <p>
          {order.shipping.city}, {order.shipping.state} - {order.shipping.pincode}
        </p>
        <p>Phone: {order.shipping.phone}</p>
        <p>Email: {order.shipping.email}</p>
      </div>

      <div className="mt-6 text-right">
        <h2 className="text-xl font-bold">
          Total Paid: ₹{order.total.toFixed(2)}
        </h2>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => navigate("/")}
          className="rounded bg-blue-600 px-6 py-2 text-white"
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}
