"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useMenu } from "@/lib/menu-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Sparkles, Star } from "lucide-react"
import Link from "next/link"

export default function MenuPage() {
  const { menuItems, categories } = useMenu()
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const formatPrice = (price: number) => {
    return price.toLocaleString("fr-FR")
  }

  const groupedItems = categories
    .map((category) => ({
      category,
      items: filteredItems.filter((item) => item.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-neutral-900 to-zinc-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-4 sm:left-10 w-32 sm:w-48 h-32 sm:h-48 bg-yellow-600/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-4 sm:right-10 w-40 sm:w-64 h-40 sm:h-64 bg-yellow-600/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-yellow-600/40 rounded-full animate-float-slow"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-yellow-600/30 rounded-full animate-float-medium"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-yellow-600/50 rounded-full animate-float-fast"></div>
      </div>

      <div className="bg-black/40 backdrop-blur-md border-b border-yellow-600/20 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <Link href="/">
              <Button
                variant="ghost"
                size="icon"
                className="text-yellow-600 hover:bg-yellow-600/10 hover:text-yellow-500 transition-all duration-300 hover:scale-110"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-4 mb-2">
                <div className="logo-container">
                  <div className="logo-bg p-2 rounded-xl shadow-lg shadow-yellow-600/10 group-hover:shadow-yellow-600/20 transition-all duration-300">
                    <Image 
                      src="/holy-logo.jpg" 
                      alt="Hollywood Café Logo" 
                      width={28} 
                      height={28} 
                      className="w-7 h-7 object-contain logo-hover-scale"
                    />
                  </div>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold gold-gradient tracking-wider">Hollywood</h1>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <div className="h-px w-4 sm:w-8 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
                <Sparkles className="h-2 w-2 sm:h-3 sm:w-3 text-yellow-600 animate-pulse" />
                <div className="h-px w-4 sm:w-8 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
              </div>
              <p className="text-xs text-yellow-600/70 tracking-widest mt-1 uppercase">Café & Lounge</p>
            </div>

            <div className="w-8 sm:w-10"></div>
          </div>

          <div className="relative max-w-sm sm:max-w-md mx-auto">
            <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-yellow-600/50 h-3 w-3 sm:h-4 sm:w-4" />
            <Input
              type="text"
              placeholder="Search our menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 sm:pl-11 bg-zinc-900/50 border-yellow-600/20 focus:border-yellow-600/40 text-zinc-100 placeholder:text-zinc-500 h-9 sm:h-11 text-sm sm:text-base transition-all duration-300 focus:scale-105"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="space-y-4">
              <Star className="w-12 h-12 text-yellow-600/50 mx-auto animate-pulse" />
              <p className="text-zinc-400 text-base sm:text-lg">No items found</p>
              <p className="text-zinc-500 text-sm">Try adjusting your search terms</p>
            </div>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-12">
            {groupedItems.map(({ category, items }, categoryIndex) => (
              <div 
                key={category.id} 
                className={`space-y-4 sm:space-y-6 transition-all duration-1000 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${categoryIndex * 200}ms` }}
              >
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    <div className="h-px w-6 sm:w-12 bg-gradient-to-r from-transparent to-yellow-600/50"></div>
                    <span className="text-2xl sm:text-3xl animate-pulse">{category.icon}</span>
                    <div className="h-px w-6 sm:w-12 bg-gradient-to-l from-transparent to-yellow-600/50"></div>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-yellow-600 tracking-wide">
                    {category.name}
                  </h2>
                  <div className="h-px w-16 sm:w-24 mx-auto bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {items.map((item, itemIndex) => (
                    <Card
                      key={item.id}
                      className={`bg-zinc-900/50 backdrop-blur-sm border-yellow-600/20 hover:border-yellow-600/40 hover:shadow-lg hover:shadow-yellow-600/5 transition-all duration-500 hover:scale-105 group ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{ transitionDelay: `${(categoryIndex * 200) + (itemIndex * 100)}ms` }}
                    >
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex justify-between items-start gap-3 sm:gap-4">
                          <div className="flex-1 space-y-1 sm:space-y-2">
                            <h3 className="font-serif text-lg sm:text-xl text-zinc-100 leading-tight group-hover:text-yellow-100 transition-colors">
                              {item.name}
                            </h3>
                            {item.description && (
                              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-xl sm:text-2xl font-bold text-yellow-600 group-hover:text-yellow-500 transition-colors">
                              {formatPrice(item.price)}
                            </p>
                            <p className="text-xs text-yellow-600/60 tracking-wider">TND</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-yellow-600/20 bg-black/40 backdrop-blur-md mt-8 sm:mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-4 h-4 text-yellow-600 animate-pulse" />
            <p className="text-zinc-400 text-sm sm:text-base">
              Experience the finest selection at <span className="text-yellow-600 font-serif">Hollywood Café</span>
            </p>
            <Star className="w-4 h-4 text-yellow-600 animate-pulse delay-1000" />
          </div>
        </div>
      </div>
    </div>
  )
}
