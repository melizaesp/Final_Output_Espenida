"use client"

import Link from "next/link"
import type { CartItem } from "@/lib/types"

interface HeaderProps {
  cartItems: CartItem[]
  onCartClick: () => void
  cartOpen: boolean
}

export function Header({ cartItems, onCartClick, cartOpen }: HeaderProps) {
  const cartTotal = cartItems.reduce((sum, item) => sum + item.cartQuantity, 0)

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          🌸 MelShop
        </Link>

        <div className="relative">
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-primary-foreground/10 rounded-lg transition"
            aria-label="Shopping cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartTotal > 0 && (
              <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartTotal}
              </span>
            )}
          </button>

          {cartOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-card rounded-lg shadow-xl border border-border p-4 max-h-96 overflow-y-auto">
              {cartItems.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-center py-2 border-b border-border">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.cartQuantity} × ${item.price}
                          </p>
                        </div>
                        <p className="font-bold text-sm text-primary">${(item.price * item.cartQuantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/cart"
                    className="block mt-4 w-full bg-primary text-primary-foreground py-2 rounded-lg text-center font-semibold hover:bg-primary/90 transition"
                  >
                    View All Carts
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
