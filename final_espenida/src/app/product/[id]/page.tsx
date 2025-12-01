"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import type { Product, CartItem } from "@/lib/types"
import { defaultProducts } from "@/lib/default-products"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const foundProduct = defaultProducts.find((p) => p.id === params.id)
    setProduct(foundProduct || null)
  }, [params.id])

  const handleAddToCart = () => {
    if (!product) return

    const cartItem: CartItem = {
      ...product,
      cartQuantity: quantity,
    }

    const savedCart = localStorage.getItem("melshop-cart")
    const cart: CartItem[] = savedCart ? JSON.parse(savedCart) : []

    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      existingItem.cartQuantity += quantity
    } else {
      cart.push(cartItem)
    }

    localStorage.setItem("melshop-cart", JSON.stringify(cart))
    router.push("/")
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Product not found</p>
      </div>
    )
  }

  const isLowStock = product.quantity < 5

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 font-semibold">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            {isLowStock && (
              <p className="mt-4 low-stock text-center font-semibold py-2 rounded">⚠ Low Stock Available</p>
            )}
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-primary font-semibold text-sm mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>

              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${i < Math.floor(product.rating) ? "text-accent" : "text-muted-foreground"}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{product.rating} out of 5</span>
              </div>

              <Card className="p-6 mb-6 bg-secondary/10">
                <p className="text-foreground mb-4">{product.description}</p>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Specifications:</h3>
                  <p className="text-muted-foreground text-sm">{product.specifications}</p>
                </div>
              </Card>
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-5xl font-bold text-primary mb-2">${product.price}</p>
              <p className="text-muted-foreground mb-6">{product.quantity} items in stock</p>

              <div className="flex gap-4 mb-6">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-primary/10 transition"
                    aria-label="Decrease quantity"
                  >
                    <span className="text-lg">−</span>
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-0 outline-none bg-transparent text-lg font-semibold"
                    min="1"
                    max={product.quantity}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                    className="p-3 hover:bg-primary/10 transition"
                    aria-label="Increase quantity"
                  >
                    <span className="text-lg">+</span>
                  </button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to Cart
              </Button>

              {product.quantity === 0 && (
                <p className="text-center text-destructive mt-4 font-semibold">Out of Stock</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
