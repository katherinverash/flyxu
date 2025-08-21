"use client"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ArrowLeft, Phone, X, MapPin, Navigation, Clock, DollarSign, Star, Car, Bike } from "lucide-react"

interface TripStatus {
  status: "searching" | "driver_assigned" | "driver_arriving" | "driver_arrived" | "in_progress" | "completed"
  message: string
  estimatedArrival?: number
  progress: number
}

export default function TripTrackingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const driverId = searchParams.get("driver") || "1"
  const securityCode = searchParams.get("code") || ""

  const [tripStatus, setTripStatus] = useState<TripStatus>({
    status: "driver_assigned",
    message: "Tu conductor ha sido asignado",
    estimatedArrival: 5,
    progress: 20,
  })

  const [currentPrice, setCurrentPrice] = useState(180)
  const [tripDistance, setTripDistance] = useState(0)
  const [tripDuration, setTripDuration] = useState(0)
  const [driverLocation, setDriverLocation] = useState({ lat: 19.432, lng: -99.133 })

  // Mock driver data (in real app, this would come from API)
  const drivers = {
    "1": {
      id: "1",
      name: "Carlos Mendoza",
      rating: 4.8,
      totalTrips: 1247,
      avatar: "/placeholder.svg?height=40&width=40&text=CM",
      vehicleModel: "Toyota Corolla 2020",
      vehiclePlate: "ABC-123",
      vehicleColor: "Blanco",
      phone: "+52 55 1234 5678",
    },
    "2": {
      id: "2",
      name: "Ana Rodríguez",
      rating: 4.9,
      totalTrips: 892,
      avatar: "/placeholder.svg?height=40&width=40&text=AR",
      vehicleModel: "Nissan Sentra 2021",
      vehiclePlate: "XYZ-789",
      vehicleColor: "Gris",
      phone: "+52 55 9876 5432",
    },
    "3": {
      id: "3",
      name: "Miguel Torres",
      rating: 4.7,
      totalTrips: 2156,
      avatar: "/placeholder.svg?height=40&width=40&text=MT",
      vehicleModel: "Honda CB 150",
      vehiclePlate: "MOT-456",
      vehicleColor: "Negro",
      phone: "+52 55 5555 1234",
    },
  }

  const driver = drivers[driverId as keyof typeof drivers] || drivers["1"]

  // Simulate trip progress
  useEffect(() => {
    const interval = setInterval(() => {
      setTripStatus((prev) => {
        let newStatus = prev

        switch (prev.status) {
          case "driver_assigned":
            if (prev.progress >= 40) {
              newStatus = {
                status: "driver_arriving",
                message: `${driver.name} está en camino`,
                estimatedArrival: Math.max(1, (prev.estimatedArrival || 5) - 1),
                progress: 50,
              }
            } else {
              newStatus = {
                ...prev,
                progress: prev.progress + 5,
                estimatedArrival: Math.max(1, (prev.estimatedArrival || 5) - 0.2),
              }
            }
            break

          case "driver_arriving":
            if (prev.progress >= 80) {
              newStatus = {
                status: "driver_arrived",
                message: `${driver.name} ha llegado`,
                progress: 85,
              }
            } else {
              newStatus = {
                ...prev,
                progress: prev.progress + 3,
                estimatedArrival: Math.max(0, (prev.estimatedArrival || 3) - 0.3),
              }
            }
            break

          case "driver_arrived":
            // Wait for user interaction to start trip
            break

          case "in_progress":
            if (prev.progress >= 100) {
              newStatus = {
                status: "completed",
                message: "¡Viaje completado!",
                progress: 100,
              }
              // Navigate to trip completion page
              setTimeout(() => {
                router.push("/trip-completion")
              }, 2000)
            } else {
              newStatus = {
                ...prev,
                progress: prev.progress + 2,
              }
              // Update price and distance during trip
              setCurrentPrice((prev) => prev + Math.random() * 5)
              setTripDistance((prev) => prev + 0.1)
              setTripDuration((prev) => prev + 1)
            }
            break
        }

        return newStatus
      })

      // Simulate driver movement
      setDriverLocation((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [driver.name, router])

  const handleStartTrip = () => {
    setTripStatus({
      status: "in_progress",
      message: "Viaje en progreso",
      progress: 85,
    })
  }

  const handleCallDriver = () => {
    // In real app, this would initiate a phone call
    window.open(`tel:${driver.phone}`)
  }

  const handleCancelTrip = () => {
    // Navigate back to map
    router.push("/map")
  }

  const getStatusColor = () => {
    switch (tripStatus.status) {
      case "driver_assigned":
      case "driver_arriving":
        return "bg-yellow-500"
      case "driver_arrived":
        return "bg-blue-500"
      case "in_progress":
        return "bg-primary"
      case "completed":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getVehicleIcon = () => {
    return driver.vehicleModel.toLowerCase().includes("moto") || driver.vehicleModel.toLowerCase().includes("cb") ? (
      <Bike className="h-5 w-5" />
    ) : (
      <Car className="h-5 w-5" />
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-serif font-bold text-lg">Tu Viaje</h1>
            <p className="font-sans text-sm text-muted-foreground">{tripStatus.message}</p>
          </div>
        </div>
        <Badge variant="secondary" className={`${getStatusColor()} text-white font-sans`}>
          {tripStatus.status === "driver_assigned" && "Asignado"}
          {tripStatus.status === "driver_arriving" && "En camino"}
          {tripStatus.status === "driver_arrived" && "Ha llegado"}
          {tripStatus.status === "in_progress" && "En viaje"}
          {tripStatus.status === "completed" && "Completado"}
        </Badge>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-primary/5 to-accent/10">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[url('/city-map-streets.png')] bg-cover bg-center"></div>
          </div>
        </div>

        {/* Route Line (Mock) */}
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path
              d="M 10 80 Q 30 20 50 50 Q 70 80 90 20"
              stroke="rgb(21, 128, 61)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>
        </div>

        {/* Driver Location Marker */}
        <div
          className="absolute transition-all duration-2000 ease-in-out"
          style={{
            top: `${40 + (driverLocation.lat - 19.432) * 10000}%`,
            left: `${50 + (driverLocation.lng + 99.133) * 10000}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="relative">
            <div className="w-8 h-8 bg-primary rounded-full border-2 border-white shadow-lg flex items-center justify-center">
              {getVehicleIcon()}
            </div>
            <div className="absolute -inset-2 bg-primary/20 rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Pickup Location */}
        <div className="absolute top-3/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-6 h-6 bg-accent rounded-full border-2 border-white shadow-lg"></div>
        </div>

        {/* Destination Location */}
        <div className="absolute top-1/4 right-1/4 transform translate-x-1/2 -translate-y-1/2">
          <MapPin className="w-6 h-6 text-primary drop-shadow-lg" />
        </div>

        {/* Trip Progress Card */}
        <div className="absolute top-4 left-4 right-4">
          <Card className="shadow-lg border-0 bg-card/90 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm font-medium">{tripStatus.message}</span>
                  {tripStatus.estimatedArrival && (
                    <Badge variant="outline" className="font-sans">
                      <Clock className="h-3 w-3 mr-1" />
                      {Math.ceil(tripStatus.estimatedArrival)} min
                    </Badge>
                  )}
                </div>
                <Progress value={tripStatus.progress} className="h-2" />
                {tripStatus.status === "in_progress" && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-sans text-muted-foreground">
                      {tripDistance.toFixed(1)} km • {Math.floor(tripDuration / 60)}:
                      {(tripDuration % 60).toString().padStart(2, "0")}
                    </span>
                    <span className="font-sans font-semibold">${currentPrice.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Card - Driver Info & Actions */}
      <div className="p-4">
        <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
          <CardContent className="p-6 space-y-4">
            {/* Driver Info */}
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={driver.avatar || "/placeholder.svg"} alt={driver.name} />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-lg">
                  {driver.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-serif font-bold text-lg">{driver.name}</h3>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-sans">{driver.rating}</span>
                  </div>
                  <span className="font-sans">{driver.totalTrips} viajes</span>
                </div>
                <p className="font-sans text-sm text-muted-foreground mt-1">
                  {driver.vehicleModel} • {driver.vehicleColor} • {driver.vehiclePlate}
                </p>
              </div>
            </div>

            {/* Security Code */}
            {securityCode && tripStatus.status === "driver_arrived" && (
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm font-medium">Código de seguridad:</span>
                  <span className="font-mono text-lg font-bold">{securityCode}</span>
                </div>
                <p className="font-sans text-xs text-muted-foreground mt-1">Comparte este código con tu conductor</p>
              </div>
            )}

            {/* Price Info */}
            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-sans font-semibold">
                  {tripStatus.status === "in_progress" ? "Precio actual:" : "Precio estimado:"}
                </span>
              </div>
              <span className="font-sans font-bold text-xl">${currentPrice.toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button onClick={handleCallDriver} variant="outline" className="flex-1 font-sans bg-transparent">
                <Phone className="h-4 w-4 mr-2" />
                Llamar
              </Button>

              {tripStatus.status === "driver_arrived" ? (
                <Button onClick={handleStartTrip} className="flex-1 font-sans font-semibold">
                  <Navigation className="h-4 w-4 mr-2" />
                  Iniciar Viaje
                </Button>
              ) : tripStatus.status !== "in_progress" && tripStatus.status !== "completed" ? (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="flex-1 font-sans">
                      <X className="h-4 w-4 mr-2" />
                      Cancelar
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="font-serif">¿Cancelar viaje?</AlertDialogTitle>
                      <AlertDialogDescription className="font-sans">
                        ¿Estás seguro de que quieres cancelar este viaje? Esta acción no se puede deshacer.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="font-sans">No, continuar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleCancelTrip}
                        className="bg-destructive text-destructive-foreground font-sans"
                      >
                        Sí, cancelar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ) : (
                <Button disabled className="flex-1 font-sans">
                  <Navigation className="h-4 w-4 mr-2" />
                  En viaje...
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
