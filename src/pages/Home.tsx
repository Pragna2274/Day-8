import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import ProductCard from "../components/common/productCard"

import HeroBanner from "../components/common/HeroBanner"
import Categories from "../components/common/Categories"

export default function Home() {
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data)
    })
  }, [])

  return (
    <>
      <HeroBanner />
      <Categories />

      {products.length === 0 ? (
        <p className="p-10 text-center">Loading products...</p>
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
}
