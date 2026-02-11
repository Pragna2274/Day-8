import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import BackButton from "../components/common/BackButton"

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  })

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()

    if (!cart.length) {
      alert("Cart is empty")
      return
    }

    const order = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      total,
      shipping: form,
      paymentMethod: "Cash on Delivery",
      status: "Confirmed",
    }

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    )

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, order])
    )

    clearCart()

    navigate("/order-confirmation", { state: order })
  }

  if (!cart.length)
    return (
      <div className="p-10">
        <BackButton />
        <p>Your cart is empty.</p>
      </div>
    )

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <BackButton />

      <h1 className="mb-6 text-2xl font-bold">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Contact Details */}
        <div>
          <h2 className="mb-3 font-semibold">Contact Details</h2>

          <input
            name="fullName"
            placeholder="Full Name"
            className="w-full mb-3 border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full mb-3 border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
        </div>

        {/* Shipping Address */}
        <div>
          <h2 className="mb-3 font-semibold">Shipping Address</h2>

          <input
            name="address"
            placeholder="Address Line"
            className="w-full mb-3 border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="city"
            placeholder="City"
            className="w-full mb-3 border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="state"
            placeholder="State"
            className="w-full mb-3 border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="pincode"
            placeholder="Pincode"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
        </div>

        {/* Payment */}
        <div>
          <h2 className="mb-3 font-semibold">Payment Method</h2>

          <div className="rounded border p-4 bg-gray-50">
            <p className="font-medium">
              Cash on Delivery (COD)
            </p>
          </div>
        </div>

        {/* Total */}
        <div className="text-right">
          <h2 className="text-xl font-bold">
            Total: ₹{total.toFixed(2)}
          </h2>
        </div>

        {/* Place Order */}
        <button
          type="submit"
          className="w-full rounded bg-blue-600 py-3 text-white hover:bg-blue-700"
        >
          Place Order
        </button>

      </form>
    </div>
  )
}
