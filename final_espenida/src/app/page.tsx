"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { CategoryFilter } from "@/components/category-filter"
import { AddProductModal } from "@/components/add-product-modal"
import type { Product, CartItem } from "@/lib/types"
import { defaultProducts } from "@/lib/default-products"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [products, setProducts] = useState<Product[]>(defaultProducts)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const savedCart = localStorage.getItem("melshop-cart")
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("melshop-cart", JSON.stringify(cartItems))
  }, [cartItems])

  const categories = [...new Set(products.map((p) => p.category))]

  const filteredProducts = selectedCategory ? products.filter((p) => p.category === selectedCategory) : products

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item,
        )
      }
      return [...prevItems, { ...product, cartQuantity: 1 }]
    })
  }

  const handleAddProduct = (newProduct: Omit<Product, "id">) => {
    const id = String(Date.now())
    setProducts([...products, { ...newProduct, id }])
    setModalOpen(false)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header cartItems={cartItems} onCartClick={() => setCartOpen(!cartOpen)} cartOpen={cartOpen} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Welcome to MelShop</h1>
            <p className="text-muted-foreground">Discover our beautiful collection of fresh flowers</p>
          </div>
          <Button
            onClick={() => setModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
            size="lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Product
          </Button>
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No products found in this category</p>
          </div>
        )}
      </div>

      <AddProductModal open={modalOpen} onClose={() => setModalOpen(false)} onAddProduct={handleAddProduct} />
    </main>
  )
}
