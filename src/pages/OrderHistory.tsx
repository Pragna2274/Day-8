import { useEffect, useState } from "react"
import BackButton from "../components/common/BackButton"

export default function OrderHistory() {
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    const storedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    )
    setOrders(storedOrders.reverse()) // latest first
  }, [])

  if (orders.length === 0) {
    return (
      <div className="p-10">
        <BackButton />
        <p className="mt-4 text-center text-lg">
          No orders placed yet.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <BackButton />

      <h1 className="mb-6 text-2xl font-bold">
        Order History
      </h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="mb-8 rounded-lg border p-6"
        >
          <div className="mb-4">
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Status:</strong> {order.status}</p>
          </div>

          {order.items.map((item: any) => (
            <div
              key={item.id}
              className="mb-4 flex items-center gap-6 border-b pb-4"
            >
              <img
                src={item.image}
                className="h-16 w-16 object-contain"
              />

              <div className="flex-1">
                <p>{item.title}</p>
                <p>Quantity: {item.quantity}</p>
              </div>

              <p className="font-semibold">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <div className="mt-4 text-right">
            <h2 className="font-bold">
              Total: ₹{order.total.toFixed(2)}
            </h2>
          </div>
        </div>
      ))}
    </div>
  )
}
