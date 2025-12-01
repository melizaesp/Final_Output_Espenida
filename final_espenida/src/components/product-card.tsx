"use client"

import Link from "next/link"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isLowStock = product.quantity < 5

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/product/${product.id}`}>
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
        />
      </Link>

      <div className="p-4">
        <Link href={`/product/${product.id}`} className="block">
          <h3 className="font-semibold text-lg text-foreground hover:text-primary transition">{product.name}</h3>
        </Link>

        <p className="text-sm text-muted-foreground mt-1">{product.category}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">★ {product.rating}</span>
          {isLowStock && <span className="low-stock text-xs font-semibold px-2 py-1 rounded">Low Stock</span>}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">${product.price}</p>
            <p className="text-xs text-muted-foreground">{product.quantity} in stock</p>
          </div>
          <Button
            onClick={() => onAddToCart(product)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  )
}
