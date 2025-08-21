"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Navigation, Car, Bike, Wallet, User, Search, Clock, DollarSign } from "lucide-react"

export default function MapPage() {
  const router = useRouter()
  const [selectedVehicle, setSelectedVehicle] = useState<"auto" | "moto">("auto")
  const [pickup, setPickup] = useState("")
  const [destination, setDestination] = useState("")
  const [estimatedPrice, setEstimatedPrice] = useState(0)
  const [estimatedTime, setEstimatedTime] = useState(0)
  const [userLocation, setUserLocation] = useState({ lat: 19.4326, lng: -99.1332 }) // Mexico City default

  // Mock user data
  const user = {
    name: "María González",
    balance: 250.5,
    avatar: "/generic-user-avatar.png",
  }

  // Calculate estimated price based on distance (mock calculation)
  useEffect(() => {
    if (pickup && destination) {
      const mockDistance = Math.random() * 15 + 2 // 2-17 km
      const pricePerKm = selectedVehicle === "auto" ? 20 : 15
      setEstimatedPrice(mockDistance * pricePerKm)
      setEstimatedTime(Math.round(mockDistance * 3 + Math.random() * 10)) // Mock time calculation
    } else {
      setEstimatedPrice(0)
      setEstimatedTime(0)
    }
  }, [pickup, destination, selectedVehicle])

  const handleRequestRide = () => {
    if (pickup && destination) {
      const params = new URLSearchParams({
        pickup,
        destination,
        vehicle: selectedVehicle,
        price: estimatedPrice.toString(),
        time: estimatedTime.toString(),
      })
      router.push(`/trip-selection?${params.toString()}`)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-sans font-medium text-sm">Hola, {user.name.split(" ")[0]}</p>
            <p className="font-sans text-xs text-muted-foreground">¿A dónde vamos hoy?</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={() => router.push("/wallet")}>
            <Wallet className="h-4 w-4 text-primary" />
            <span className="font-sans font-semibold text-sm">${user.balance.toFixed(2)}</span>
          </Button>
          <Button variant="ghost" size="sm">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-primary/5 to-accent/10">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[url('/city-map-streets.png')] bg-cover bg-center"></div>
          </div>
        </div>

        {/* User Location Marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg"></div>
            <div className="absolute -inset-2 bg-primary/20 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Vehicle Type Selector */}
        <div className="absolute top-4 right-4">
          <Card className="shadow-lg border-0 bg-card/90 backdrop-blur-sm">
            <CardContent className="p-3">
              <div className="flex gap-2">
                <Button
                  variant={selectedVehicle === "auto" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedVehicle("auto")}
                  className="flex items-center gap-2 font-sans"
                >
                  <Car className="h-4 w-4" />
                  Auto
                </Button>
                <Button
                  variant={selectedVehicle === "moto" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedVehicle("moto")}
                  className="flex items-center gap-2 font-sans"
                >
                  <Bike className="h-4 w-4" />
                  Moto
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Location Input Card */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
            <CardContent className="p-6 space-y-4">
              {/* Pickup Location */}
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                </div>
                <Input
                  placeholder="¿Desde dónde te recogemos?"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="pl-10 font-sans bg-input/50"
                />
                <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <Navigation className="h-4 w-4 text-primary" />
                </Button>
              </div>

              {/* Destination */}
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <Input
                  placeholder="¿A dónde quieres ir?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="pl-10 font-sans bg-input/50"
                />
                <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>

              {/* Price Estimation */}
              {estimatedPrice > 0 && (
                <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-sans font-semibold text-sm">
                      Precio estimado: ${estimatedPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-sans text-sm text-muted-foreground">{estimatedTime} min</span>
                  </div>
                </div>
              )}

              {/* Request Ride Button */}
              <Button
                onClick={handleRequestRide}
                disabled={!pickup || !destination}
                className="w-full h-12 font-sans font-semibold text-base"
                size="lg"
              >
                Solicitar Viaje
              </Button>

              {/* Quick Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 font-sans bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Casa
                </Button>
                <Button variant="outline" size="sm" className="flex-1 font-sans bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Trabajo
                </Button>
                <Button variant="outline" size="sm" className="flex-1 font-sans bg-transparent">
                  <Clock className="h-4 w-4 mr-2" />
                  Recientes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
