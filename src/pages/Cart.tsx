import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"
import BackButton from "../components/common/BackButton"

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (cart.length === 0)
    return (
      <div className="p-10 text-center">
        <BackButton />
        <p>Your cart is empty.</p>
      </div>
    )

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">

      {}
      <BackButton />

      <h1 className="mb-6 text-2xl font-bold">Your Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="mb-6 flex items-center gap-6 rounded-lg border p-4"
        >
          <img
            src={item.image}
            className="h-20 w-20 object-contain"
          />

          <div className="flex-1">
            <p className="font-medium">{item.title}</p>
            <p className="text-green-600 font-bold">
              ₹{item.price}
            </p>

            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => decreaseQty(item.id)}
                className="px-2 border rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQty(item.id)}
                className="px-2 border rounded"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <p className="font-bold">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              className="mt-2 text-sm text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="mt-8 text-right">
        <h2 className="text-xl font-bold">
          Total: ₹{total.toFixed(2)}
        </h2>

        <button
          onClick={() => navigate("/checkout")}
          className="mt-4 rounded bg-blue-600 px-6 py-2 text-white"
        >
          Checkout
        </button>
      </div>
    </div>
  )
}
