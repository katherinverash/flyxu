"use client"

import type React from "react"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Car, Bike, Star, Clock, MapPin, Shield } from "lucide-react"

interface Driver {
  id: string
  name: string
  rating: number
  totalTrips: number
  avatar: string
  vehicleModel: string
  vehiclePlate: string
  vehicleColor: string
  estimatedArrival: number
}

interface VehicleOption {
  type: "auto" | "moto"
  name: string
  description: string
  pricePerKm: number
  estimatedPrice: number
  estimatedTime: number
  drivers: Driver[]
  icon: React.ReactNode
}

export default function TripSelectionPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get trip details from URL params (in real app, this would come from navigation state)
  const pickup = searchParams.get("pickup") || "Tu ubicación actual"
  const destination = searchParams.get("destination") || "Destino seleccionado"
  const vehicleType = (searchParams.get("vehicle") as "auto" | "moto") || "auto"

  const [selectedDriver, setSelectedDriver] = useState<string | null>(null)
  const [securityCode, setSecurityCode] = useState("")
  const [showSecurityCode, setShowSecurityCode] = useState(false)

  // Mock data for available vehicles and drivers
  const vehicleOptions: VehicleOption[] = [
    {
      type: "auto",
      name: "FlyXu Auto",
      description: "Cómodo y espacioso",
      pricePerKm: 20,
      estimatedPrice: 180,
      estimatedTime: 12,
      icon: <Car className="h-6 w-6" />,
      drivers: [
        {
          id: "1",
          name: "Carlos Mendoza",
          rating: 4.8,
          totalTrips: 1247,
          avatar: "/placeholder.svg?height=40&width=40&text=CM",
          vehicleModel: "Toyota Corolla 2020",
          vehiclePlate: "ABC-123",
          vehicleColor: "Blanco",
          estimatedArrival: 5,
        },
        {
          id: "2",
          name: "Ana Rodríguez",
          rating: 4.9,
          totalTrips: 892,
          avatar: "/placeholder.svg?height=40&width=40&text=AR",
          vehicleModel: "Nissan Sentra 2021",
          vehiclePlate: "XYZ-789",
          vehicleColor: "Gris",
          estimatedArrival: 8,
        },
      ],
    },
    {
      type: "moto",
      name: "FlyXu Moto",
      description: "Rápido y económico",
      pricePerKm: 15,
      estimatedPrice: 135,
      estimatedTime: 8,
      icon: <Bike className="h-6 w-6" />,
      drivers: [
        {
          id: "3",
          name: "Miguel Torres",
          rating: 4.7,
          totalTrips: 2156,
          avatar: "/placeholder.svg?height=40&width=40&text=MT",
          vehicleModel: "Honda CB 150",
          vehiclePlate: "MOT-456",
          vehicleColor: "Negro",
          estimatedArrival: 3,
        },
      ],
    },
  ]

  const selectedVehicleOption = vehicleOptions.find((v) => v.type === vehicleType) || vehicleOptions[0]
  const selectedDriverData = selectedVehicleOption.drivers.find((d) => d.id === selectedDriver)

  const handleConfirmTrip = () => {
    if (!selectedDriver) return

    if (showSecurityCode && !securityCode) {
      alert("Por favor ingresa el código de seguridad")
      return
    }

    // Navigate to trip tracking page
    router.push(`/trip-tracking?driver=${selectedDriver}&code=${securityCode}`)
  }

  const generateSecurityCode = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString()
    setSecurityCode(code)
    setShowSecurityCode(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-sm">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="font-serif font-bold text-lg">Seleccionar Viaje</h1>
          <p className="font-sans text-sm text-muted-foreground">Elige tu conductor</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Trip Summary */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center gap-2 mt-1">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <div className="w-0.5 h-8 bg-border"></div>
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="font-sans text-sm text-muted-foreground">Recogida</p>
                    <p className="font-sans font-medium">{pickup}</p>
                  </div>
                  <div>
                    <p className="font-sans text-sm text-muted-foreground">Destino</p>
                    <p className="font-sans font-medium">{destination}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Type Selection */}
        <div className="space-y-3">
          <h2 className="font-serif font-semibold text-lg">Tipo de Vehículo</h2>
          <div className="grid gap-3">
            {vehicleOptions.map((option) => (
              <Card
                key={option.type}
                className={`cursor-pointer transition-all ${
                  selectedVehicleOption.type === option.type ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
                }`}
                onClick={() => {
                  // In real app, this would update the URL and recalculate
                  console.log("Selected vehicle:", option.type)
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">{option.icon}</div>
                      <div>
                        <h3 className="font-sans font-semibold">{option.name}</h3>
                        <p className="font-sans text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-sans font-bold text-lg">${option.estimatedPrice}</p>
                      <p className="font-sans text-sm text-muted-foreground">{option.estimatedTime} min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Available Drivers */}
        <div className="space-y-3">
          <h2 className="font-serif font-semibold text-lg">Conductores Disponibles</h2>
          <div className="space-y-3">
            {selectedVehicleOption.drivers.map((driver) => (
              <Card
                key={driver.id}
                className={`cursor-pointer transition-all ${
                  selectedDriver === driver.id ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
                }`}
                onClick={() => setSelectedDriver(driver.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={driver.avatar || "/placeholder.svg"} alt={driver.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {driver.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-sans font-semibold">{driver.name}</h3>
                        <Badge variant="secondary" className="font-sans">
                          <Clock className="h-3 w-3 mr-1" />
                          {driver.estimatedArrival} min
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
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
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Security Code Section */}
        {selectedDriver && (
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Código de Seguridad
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-sans text-sm text-muted-foreground">
                Para tu seguridad, comparte este código con tu conductor antes de iniciar el viaje.
              </p>

              {!showSecurityCode ? (
                <Button onClick={generateSecurityCode} variant="outline" className="w-full font-sans bg-transparent">
                  Generar Código de Seguridad
                </Button>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="security-code" className="font-sans font-medium">
                    Tu código de seguridad
                  </Label>
                  <Input
                    id="security-code"
                    value={securityCode}
                    readOnly
                    className="text-center text-2xl font-mono font-bold tracking-widest"
                  />
                  <p className="font-sans text-xs text-muted-foreground text-center">
                    Comparte este código con {selectedDriverData?.name}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={() => router.back()} className="flex-1 font-sans">
            Cancelar
          </Button>
          <Button onClick={handleConfirmTrip} disabled={!selectedDriver} className="flex-1 font-sans font-semibold">
            Confirmar Viaje
          </Button>
        </div>
      </div>
    </div>
  )
}
