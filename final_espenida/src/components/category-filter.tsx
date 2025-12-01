"use client"

import { Button } from "@/components/ui/button"

interface CategoryFilterProps {
  categories: string[]
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export function CategoryFilter({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <Button
        onClick={() => onCategoryChange(null)}
        variant={selectedCategory === null ? "default" : "outline"}
        className={selectedCategory === null ? "bg-primary hover:bg-primary/90" : ""}
      >
        All Products
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          onClick={() => onCategoryChange(category)}
          variant={selectedCategory === category ? "default" : "outline"}
          className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
