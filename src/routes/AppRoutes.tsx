import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import ProductDetail from "../pages/productDetail"
import Cart from "../pages/cart"
import Login from "../pages/Login"
import Checkout from "../pages/checkout"
import Wishlist from "../pages/wishlist"
import OrderConfirmation from "../pages/OrderConfirmation"
import OrderHistory from "../pages/OrderHistory"
import ProtectedRoute from "./ProtectedRoute"

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/products/:id" element={<ProductDetail />} />

      <Route path="/cart" element={<Cart />} />

      <Route path="/login" element={<Login />} />

      {/* Protected Checkout Route */}
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      {/* Protected Wishlist Route */}
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        }
      />

      {/* Protected Order Confirmation Route */}
      <Route
        path="/order-confirmation"
        element={
          <ProtectedRoute>
            <OrderConfirmation />
          </ProtectedRoute>
        }
      />
      <Route
  path="/orders"
  element={
    <ProtectedRoute>
      <OrderHistory />
    </ProtectedRoute>
  }
/>

    </Routes>
    
  )
}
