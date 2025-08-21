"use client"
import { MapPin } from "lucide-react"

interface MapMarkerProps {
  type: "pickup" | "destination" | "user"
  className?: string
}

export function MapMarker({ type, className = "" }: MapMarkerProps) {
  const getMarkerStyle = () => {
    switch (type) {
      case "pickup":
        return "bg-accent text-accent-foreground"
      case "destination":
        return "bg-primary text-primary-foreground"
      case "user":
        return "bg-blue-500 text-white"
      default:
        return "bg-primary text-primary-foreground"
    }
  }

  return (
    <div className={`relative ${className}`}>
      <div
        className={`w-8 h-8 rounded-full ${getMarkerStyle()} flex items-center justify-center shadow-lg border-2 border-white`}
      >
        <MapPin className="w-4 h-4" />
      </div>
      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent border-t-current"></div>
    </div>
  )
}
