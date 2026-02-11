import { Button } from "../ui/button"
import { useCart } from "../../context/CartContext"
import { useAuth } from "../../context/AuthContext"
import { useWishlist } from "../../context/WishlistContext"
import { Link } from "react-router-dom"

export default function Navbar() {
  const { cart } = useCart()
  const { user, logout } = useAuth()
  const { wishlist } = useWishlist()

  const totalCartItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">

        {}
        <Link to="/">
          <h1 className="cursor-pointer text-xl font-bold text-blue-600">
            MegaMart
          </h1>
        </Link>

        {}
        <input
          className="flex-1 rounded-md border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search essentials, groceries and more..."
        />

        {}
        {user ? (
          <button
            onClick={logout}
            className="rounded border px-4 py-2 hover:bg-gray-100"
          >
            Logout
          </button>
        ) : (
          <Link to="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
        )}

        {}
        <div className="relative">
          <Link to="/wishlist">
            <Button variant="outline">Wishlist</Button>
          </Link>

          {wishlist.length > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-pink-500 px-1 text-xs font-semibold text-white shadow">
              {wishlist.length}
            </span>
          )}
        </div>

        {}
        <div>
          <Link to="/orders">
            <Button variant="outline">Orders</Button>
          </Link>
        </div>

        {}
        <div className="relative">
          <Link to="/cart">
            <Button>Cart</Button>
          </Link>

          {totalCartItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white shadow">
              {totalCartItems}
            </span>
          )}
        </div>

      </div>
    </header>
  )
}
