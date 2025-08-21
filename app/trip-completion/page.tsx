"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Star, MapPin, Clock, DollarSign, CreditCard, Wallet, Home } from "lucide-react"

export default function TripCompletionPage() {
  const router = useRouter()
  const [rating, setRating] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "card">("wallet")

  // Mock trip data
  const tripData = {
    driver: {
      name: "Carlos Mendoza",
      avatar: "/placeholder.svg?height=40&width=40&text=CM",
      rating: 4.8,
    },
    trip: {
      distance: 8.5,
      duration: "18:30",
      finalPrice: 195.5,
      pickup: "Av. Reforma 123",
      destination: "Centro Histórico",
    },
    user: {
      walletBalance: 250.5,
    },
  }

  const handlePayment = () => {
    // In real app, this would process payment
    console.log("Processing payment with:", paymentMethod)
    // Navigate back to map
    router.push("/map")
  }

  const handleRating = (stars: number) => {
    setRating(stars)
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Success Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <div>
            <h1 className="font-serif font-bold text-2xl">¡Viaje Completado!</h1>
            <p className="font-sans text-muted-foreground">Gracias por viajar con FlyXu</p>
          </div>
        </div>

        {/* Trip Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Resumen del Viaje</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Route */}
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center gap-2 mt-1">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div className="w-0.5 h-8 bg-border"></div>
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <p className="font-sans text-sm text-muted-foreground">Desde</p>
                  <p className="font-sans font-medium">{tripData.trip.pickup}</p>
                </div>
                <div>
                  <p className="font-sans text-sm text-muted-foreground">Hasta</p>
                  <p className="font-sans font-medium">{tripData.trip.destination}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Trip Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-sans text-sm text-muted-foreground">Distancia</span>
                </div>
                <p className="font-sans font-semibold">{tripData.trip.distance} km</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-sans text-sm text-muted-foreground">Tiempo</span>
                </div>
                <p className="font-sans font-semibold">{tripData.trip.duration}</p>
              </div>
            </div>

            <Separator />

            {/* Final Price */}
            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-sans font-semibold">Total a pagar:</span>
              </div>
              <span className="font-sans font-bold text-2xl">${tripData.trip.finalPrice.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Driver Rating */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Califica tu Conductor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={tripData.driver.avatar || "/placeholder.svg"} alt={tripData.driver.name} />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {tripData.driver.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-sans font-semibold">{tripData.driver.name}</h3>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-sans text-sm text-muted-foreground">{tripData.driver.rating}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`h-8 w-8 ${
                      star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 hover:text-yellow-400"
                    }`}
                  />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Método de Pago</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <button
                onClick={() => setPaymentMethod("wallet")}
                className={`w-full p-3 rounded-lg border-2 transition-all ${
                  paymentMethod === "wallet" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Wallet className="h-5 w-5 text-primary" />
                    <div className="text-left">
                      <p className="font-sans font-medium">Cartera Virtual</p>
                      <p className="font-sans text-sm text-muted-foreground">
                        Saldo: ${tripData.user.walletBalance.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  {paymentMethod === "wallet" && <div className="w-4 h-4 bg-primary rounded-full"></div>}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod("card")}
                className={`w-full p-3 rounded-lg border-2 transition-all ${
                  paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <div className="text-left">
                      <p className="font-sans font-medium">Tarjeta de Crédito</p>
                      <p className="font-sans text-sm text-muted-foreground">•••• •••• •••• 1234</p>
                    </div>
                  </div>
                  {paymentMethod === "card" && <div className="w-4 h-4 bg-primary rounded-full"></div>}
                </div>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={handlePayment} className="w-full h-12 font-sans font-semibold text-base" size="lg">
            Pagar ${tripData.trip.finalPrice.toFixed(2)}
          </Button>

          <Button onClick={() => router.push("/map")} variant="outline" className="w-full font-sans">
            <Home className="h-4 w-4 mr-2" />
            Volver al Inicio
          </Button>
        </div>
      </div>
    </div>
  )
}
