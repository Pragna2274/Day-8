import { useWishlist } from "../context/WishlistContext"
import { useCart } from "../context/CartContext"
import BackButton from "../components/common/BackButton"

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (wishlist.length === 0) {
    return (
      <p className="p-10 text-center text-lg">
        <BackButton />
        <br />
        Your wishlist is empty.
      </p>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
        <BackButton />

      <h1 className="mb-6 text-2xl font-bold">Your Wishlist</h1>

      {wishlist.map((item) => (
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
          </div>

          <div className="flex gap-3">
            <button
              onClick={() =>
                addToCart({
                  id: item.id,
                  title: item.title,
                  price: item.price,
                  image: item.image,
                })
              }
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Move to Cart
            </button>

            <button
              onClick={() => toggleWishlist(item)}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
