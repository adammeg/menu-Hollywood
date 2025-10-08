"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type MenuItem, type Category, defaultMenuItems, defaultCategories } from "./menu-data"

interface MenuContextType {
  menuItems: MenuItem[]
  categories: Category[]
  addMenuItem: (item: Omit<MenuItem, "id">) => void
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void
  deleteMenuItem: (id: string) => void
  addCategory: (category: Omit<Category, "id">) => void
  updateCategory: (id: string, category: Partial<Category>) => void
  deleteCategory: (id: string) => void
}

const MenuContext = createContext<MenuContextType | undefined>(undefined)

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  // Load data from localStorage on mount
  useEffect(() => {
    const storedItems = localStorage.getItem("menuItems")
    const storedCategories = localStorage.getItem("categories")

    if (storedItems) {
      setMenuItems(JSON.parse(storedItems))
    } else {
      setMenuItems(defaultMenuItems)
    }

    if (storedCategories) {
      setCategories(JSON.parse(storedCategories))
    } else {
      setCategories(defaultCategories)
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (menuItems.length > 0) {
      localStorage.setItem("menuItems", JSON.stringify(menuItems))
    }
  }, [menuItems])

  useEffect(() => {
    if (categories.length > 0) {
      localStorage.setItem("categories", JSON.stringify(categories))
    }
  }, [categories])

  const addMenuItem = (item: Omit<MenuItem, "id">) => {
    const newItem = { ...item, id: Date.now().toString() }
    setMenuItems([...menuItems, newItem])
  }

  const updateMenuItem = (id: string, item: Partial<MenuItem>) => {
    setMenuItems(menuItems.map((i) => (i.id === id ? { ...i, ...item } : i)))
  }

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter((i) => i.id !== id))
  }

  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory = { ...category, id: Date.now().toString() }
    setCategories([...categories, newCategory])
  }

  const updateCategory = (id: string, category: Partial<Category>) => {
    setCategories(categories.map((c) => (c.id === id ? { ...c, ...category } : c)))
  }

  const deleteCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id))
    // Also delete all items in this category
    setMenuItems(menuItems.filter((i) => i.categoryId !== id))
  }

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        categories,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        addCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}

export function useMenu() {
  const context = useContext(MenuContext)
  if (context === undefined) {
    throw new Error("useMenu must be used within a MenuProvider")
  }
  return context
}
