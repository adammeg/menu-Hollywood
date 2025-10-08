import Image from "next/image"
import { Sparkles } from "lucide-react"

export default function Loading() {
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

      <div className="flex items-center justify-center min-h-screen relative z-10">
        <div className="text-center space-y-6">
          {/* Animated Logo */}
          <div className="logo-container">
            <div className="logo-bg p-4 rounded-2xl shadow-2xl shadow-yellow-600/10">
              <Image 
                src="/holy-logo.jpg" 
                alt="Hollywood Café Logo" 
                width={48} 
                height={48} 
                className="w-12 h-12 object-contain animate-logo-float" 
                priority
              />
            </div>
          </div>

          {/* Loading Text */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold gold-gradient tracking-wider">
              Hollywood
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="h-px w-8 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
              <Sparkles className="h-3 w-3 text-yellow-600 animate-pulse" />
              <div className="h-px w-8 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
            </div>
            <p className="text-sm text-yellow-600/80 tracking-widest uppercase">Café & Lounge</p>
          </div>

          {/* Loading Animation */}
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-yellow-600 rounded-full animate-bounce-enhanced"></div>
            <div className="w-2 h-2 bg-yellow-600 rounded-full animate-bounce-enhanced delay-100"></div>
            <div className="w-2 h-2 bg-yellow-600 rounded-full animate-bounce-enhanced delay-200"></div>
          </div>

          <p className="text-zinc-400 text-sm">Loading our exquisite menu...</p>
        </div>
      </div>
    </div>
  )
}
