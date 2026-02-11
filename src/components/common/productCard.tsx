import { useCart } from "../../context/CartContext"
import { useWishlist } from "../../context/WishlistContext"

type Props = {
  product: any
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const wishlisted = isWishlisted(product.id)

  return (
    <div className="relative rounded-lg border bg-white p-4 hover:shadow-md">

      {/* Wishlist Button */}
      <button
        onClick={() =>
          toggleWishlist({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
          })
        }
        className="absolute right-3 top-3 text-xl"
      >
        {wishlisted ? "❤️" : "🤍"}
      </button>

      <img
        src={product.image}
        alt={product.title}
        className="mx-auto h-40 object-contain"
      />

      <p className="mt-3 line-clamp-2 text-sm">
        {product.title}
      </p>

      <p className="mt-2 font-bold text-green-600">
        ₹{product.price}
      </p>

      <button
        onClick={() =>
          addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
          })
        }
        className="mt-3 w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
      >
        Buy Now
      </button>
    </div>
  )
}
