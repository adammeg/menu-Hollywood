"use client"

import Link from "next/link"
import Image from "next/image"
import { Coffee, Sparkles, Star, Heart, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-neutral-900 to-zinc-950 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-yellow-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-yellow-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-yellow-600/3 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating Coffee Beans */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-600/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-yellow-600/40 rounded-full animate-float-medium"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-yellow-600/20 rounded-full animate-float-fast"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-yellow-600/50 rounded-full animate-float-slow"></div>
        
        {/* Sparkle Effects */}
        <div className="absolute top-20 right-20 w-1 h-1 bg-yellow-600 rounded-full animate-sparkle"></div>
        <div className="absolute bottom-32 left-20 w-1 h-1 bg-yellow-600 rounded-full animate-sparkle delay-1000"></div>
        <div className="absolute top-1/2 left-20 w-1 h-1 bg-yellow-600 rounded-full animate-sparkle delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-12">
          {/* Hero Section */}
          <div className={`space-y-4 sm:space-y-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex justify-center">
              <div className="logo-container group">
                <div className="logo-bg p-4 sm:p-6 rounded-2xl group-hover:shadow-yellow-600/20 transition-all duration-500 group-hover:scale-105">
                  <Image 
                    src="/holy-logo.jpg" 
                    alt="Hollywood Café Logo" 
                    width={80} 
                    height={80} 
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain logo-hover-scale animate-logo-float"
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-center gap-1 sm:gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 animate-pulse" />
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-600 animate-pulse delay-100" />
                <Star className="w-2 h-2 sm:w-3 sm:h-3 text-yellow-600 animate-pulse delay-200" />
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold gold-gradient tracking-wider animate-slide-up">
                Hollywood
              </h1>

              <div className="flex items-center justify-center gap-2">
                <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-600 animate-pulse" />
                <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
              </div>

              <p className="text-xs sm:text-sm text-yellow-600/80 tracking-[0.2em] sm:tracking-[0.3em] uppercase font-light">Café & Lounge</p>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl text-zinc-300 text-pretty font-light leading-relaxed max-w-2xl mx-auto px-4">
              Experience luxury dining with our exquisite selection of gourmet dishes and premium beverages
            </p>
          </div>

          {/* Features Section */}
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 py-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-zinc-900/30 backdrop-blur-sm border border-yellow-600/10 hover:border-yellow-600/30 transition-all duration-300 group">
              <Heart className="w-6 h-6 text-yellow-600 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-zinc-300 font-medium">Made with Love</span>
            </div>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-zinc-900/30 backdrop-blur-sm border border-yellow-600/10 hover:border-yellow-600/30 transition-all duration-300 group">
              <Clock className="w-6 h-6 text-yellow-600 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-zinc-300 font-medium">Fresh Daily</span>
            </div>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-zinc-900/30 backdrop-blur-sm border border-yellow-600/10 hover:border-yellow-600/30 transition-all duration-300 group">
              <Award className="w-6 h-6 text-yellow-600 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-zinc-300 font-medium">Premium Quality</span>
            </div>
          </div>

          {/* CTA Section */}
          <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-4 sm:pt-8 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Link href="/menu" className="group">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-black text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 shadow-lg shadow-yellow-600/20 hover:shadow-yellow-600/40 transition-all duration-300 font-semibold tracking-wide group-hover:scale-105"
              >
                <Coffee className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform" />
                View Our Menu
              </Button>
            </Link>
          </div>

          {/* Decorative Footer */}
          <div className={`pt-8 sm:pt-12 flex items-center justify-center gap-3 opacity-50 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-50 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-yellow-600/50"></div>
            <Star className="w-2 h-2 sm:w-3 sm:h-3 text-yellow-600" />
            <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-yellow-600/50"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
