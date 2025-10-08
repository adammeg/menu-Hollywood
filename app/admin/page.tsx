"use client"

import { useState } from "react"
import { useMenu } from "@/lib/menu-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Plus, Pencil, Trash2, FolderPlus } from "lucide-react"
import Link from "next/link"
import type { MenuItem } from "@/lib/menu-data"

export default function AdminPage() {
  const {
    menuItems,
    categories,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useMenu()
  const [isAddItemOpen, setIsAddItemOpen] = useState(false)
  const [isEditItemOpen, setIsEditItemOpen] = useState(false)
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    categoryId: "",
    description: "",
  })

  const [newCategory, setNewCategory] = useState({
    name: "",
    icon: "",
  })

  const handleAddItem = () => {
    if (newItem.name && newItem.price && newItem.categoryId) {
      addMenuItem({
        name: newItem.name,
        price: Number.parseFloat(newItem.price),
        categoryId: newItem.categoryId,
        description: newItem.description || undefined,
      })
      setNewItem({ name: "", price: "", categoryId: "", description: "" })
      setIsAddItemOpen(false)
    }
  }

  const handleEditItem = () => {
    if (editingItem && newItem.name && newItem.price && newItem.categoryId) {
      updateMenuItem(editingItem.id, {
        name: newItem.name,
        price: Number.parseFloat(newItem.price),
        categoryId: newItem.categoryId,
        description: newItem.description || undefined,
      })
      setEditingItem(null)
      setNewItem({ name: "", price: "", categoryId: "", description: "" })
      setIsEditItemOpen(false)
    }
  }

  const openEditDialog = (item: MenuItem) => {
    setEditingItem(item)
    setNewItem({
      name: item.name,
      price: item.price.toString(),
      categoryId: item.categoryId,
      description: item.description || "",
    })
    setIsEditItemOpen(true)
  }

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.icon) {
      addCategory(newCategory)
      setNewCategory({ name: "", icon: "" })
      setIsAddCategoryOpen(false)
    }
  }

  const filteredItems =
    selectedCategory === "all" ? menuItems : menuItems.filter((item) => item.categoryId === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      {/* Header */}
      <div className="bg-amber-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" className="text-white hover:bg-amber-700">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            </div>
            <Link href="/menu">
              <Button variant="secondary" className="bg-white text-amber-700 hover:bg-amber-50">
                View Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Categories Management */}
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-amber-900">Categories</CardTitle>
                <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                      <FolderPlus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Category</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="category-name">Category Name</Label>
                        <Input
                          id="category-name"
                          value={newCategory.name}
                          onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                          placeholder="e.g., Desserts"
                        />
                      </div>
                      <div>
                        <Label htmlFor="category-icon">Icon (emoji)</Label>
                        <Input
                          id="category-icon"
                          value={newCategory.icon}
                          onChange={(e) => setNewCategory({ ...newCategory, icon: e.target.value })}
                          placeholder="e.g., 🍰"
                        />
                      </div>
                      <Button onClick={handleAddCategory} className="w-full bg-amber-600 hover:bg-amber-700">
                        Add Category
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between p-2 bg-amber-50 rounded-lg">
                    <span className="flex items-center gap-2">
                      <span className="text-xl">{category.icon}</span>
                      <span className="font-medium text-amber-900">{category.name}</span>
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        if (
                          confirm(
                            `Delete category "${category.name}"? This will also delete all items in this category.`,
                          )
                        ) {
                          deleteCategory(category.id)
                        }
                      }}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Menu Items Management */}
          <Card className="lg:col-span-2 border-amber-200">
            <CardHeader className="bg-amber-50">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="text-amber-900">Menu Items</CardTitle>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full sm:w-[180px] border-amber-300">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-amber-600 hover:bg-amber-700 w-full sm:w-auto">
                        <Plus className="h-4 w-4 mr-1" />
                        Add Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Menu Item</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="item-name">Item Name</Label>
                          <Input
                            id="item-name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            placeholder="e.g., Café Latte"
                          />
                        </div>
                        <div>
                          <Label htmlFor="item-price">Price (DZD)</Label>
                          <Input
                            id="item-price"
                            type="number"
                            value={newItem.price}
                            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                            placeholder="e.g., 5000"
                          />
                        </div>
                        <div>
                          <Label htmlFor="item-category">Category</Label>
                          <Select
                            value={newItem.categoryId}
                            onValueChange={(value) => setNewItem({ ...newItem, categoryId: value })}
                          >
                            <SelectTrigger id="item-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id}>
                                  {cat.icon} {cat.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="item-description">Description (optional)</Label>
                          <Input
                            id="item-description"
                            value={newItem.description}
                            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                            placeholder="e.g., Rich espresso with steamed milk"
                          />
                        </div>
                        <Button onClick={handleAddItem} className="w-full bg-amber-600 hover:bg-amber-700">
                          Add Item
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredItems.map((item) => {
                  const category = categories.find((c) => c.id === item.categoryId)
                  return (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-semibold text-amber-900">{item.name}</div>
                        <div className="text-sm text-amber-600">
                          {category && `${category.icon} ${category.name}`} • {item.price.toLocaleString("fr-FR")} DZD
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEditDialog(item)}
                          className="text-amber-700 hover:text-amber-800 hover:bg-amber-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            if (confirm(`Delete "${item.name}"?`)) {
                              deleteMenuItem(item.id)
                            }
                          }}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Item Dialog */}
      <Dialog open={isEditItemOpen} onOpenChange={setIsEditItemOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Menu Item</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-item-name">Item Name</Label>
              <Input
                id="edit-item-name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-item-price">Price (DZD)</Label>
              <Input
                id="edit-item-price"
                type="number"
                value={newItem.price}
                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-item-category">Category</Label>
              <Select
                value={newItem.categoryId}
                onValueChange={(value) => setNewItem({ ...newItem, categoryId: value })}
              >
                <SelectTrigger id="edit-item-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="edit-item-description">Description (optional)</Label>
              <Input
                id="edit-item-description"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              />
            </div>
            <Button onClick={handleEditItem} className="w-full bg-amber-600 hover:bg-amber-700">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
