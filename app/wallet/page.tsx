"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ArrowLeft,
  Wallet,
  Plus,
  CreditCard,
  Building2,
  Smartphone,
  ArrowUpRight,
  ArrowDownLeft,
  Car,
  TrendingUp,
  DollarSign,
} from "lucide-react"

interface Transaction {
  id: string
  type: "recharge" | "payment" | "commission" | "refund"
  amount: number
  description: string
  date: string
  method?: string
  status: "completed" | "pending" | "failed"
}

export default function WalletPage() {
  const router = useRouter()
  const [rechargeAmount, setRechargeAmount] = useState("")
  const [selectedMethod, setSelectedMethod] = useState<"card" | "transfer" | "mobile">("card")
  const [showRechargeDialog, setShowRechargeDialog] = useState(false)

  // Mock user data
  const user = {
    name: "María González",
    balance: 250.5,
    avatar: "/generic-user-avatar.png",
    isDriver: false, // Set to true for driver view
  }

  // Mock transaction history
  const transactions: Transaction[] = [
    {
      id: "1",
      type: "payment",
      amount: -195.5,
      description: "Viaje a Centro Histórico",
      date: "2024-01-15T10:30:00Z",
      status: "completed",
    },
    {
      id: "2",
      type: "recharge",
      amount: 300.0,
      description: "Recarga con tarjeta •••• 1234",
      date: "2024-01-14T15:45:00Z",
      method: "card",
      status: "completed",
    },
    {
      id: "3",
      type: "commission",
      amount: -18.5,
      description: "Comisión viaje (10%)",
      date: "2024-01-13T09:15:00Z",
      status: "completed",
    },
    {
      id: "4",
      type: "payment",
      amount: -125.0,
      description: "Viaje a Aeropuerto",
      date: "2024-01-12T14:20:00Z",
      status: "completed",
    },
    {
      id: "5",
      type: "recharge",
      amount: 200.0,
      description: "Transferencia bancaria",
      date: "2024-01-10T11:00:00Z",
      method: "transfer",
      status: "completed",
    },
  ]

  const handleRecharge = () => {
    const amount = Number.parseFloat(rechargeAmount)
    if (amount > 0) {
      // In real app, this would process the payment
      console.log("Processing recharge:", { amount, method: selectedMethod })
      setShowRechargeDialog(false)
      setRechargeAmount("")
      // Show success message or update balance
    }
  }

  const getTransactionIcon = (transaction: Transaction) => {
    switch (transaction.type) {
      case "recharge":
        return <ArrowDownLeft className="h-4 w-4 text-green-600" />
      case "payment":
        return <ArrowUpRight className="h-4 w-4 text-red-600" />
      case "commission":
        return <TrendingUp className="h-4 w-4 text-orange-600" />
      case "refund":
        return <ArrowDownLeft className="h-4 w-4 text-blue-600" />
      default:
        return <DollarSign className="h-4 w-4 text-gray-600" />
    }
  }

  const getTransactionColor = (transaction: Transaction) => {
    switch (transaction.type) {
      case "recharge":
      case "refund":
        return "text-green-600"
      case "payment":
      case "commission":
        return "text-red-600"
      default:
        return "text-foreground"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const rechargeOptions = [
    {
      id: "card",
      name: "Tarjeta de Crédito/Débito",
      description: "Visa, Mastercard, American Express",
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      id: "transfer",
      name: "Transferencia Bancaria",
      description: "SPEI, transferencia interbancaria",
      icon: <Building2 className="h-5 w-5" />,
    },
    {
      id: "mobile",
      name: "Pago Móvil",
      description: "PayPal, Apple Pay, Google Pay",
      icon: <Smartphone className="h-5 w-5" />,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-sm">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="font-serif font-bold text-lg">Mi Cartera</h1>
          <p className="font-sans text-sm text-muted-foreground">Gestiona tu saldo y transacciones</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border-2 border-primary-foreground/20">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground font-semibold">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-sans font-medium">{user.name}</p>
                  <p className="font-sans text-sm text-primary-foreground/80">
                    {user.isDriver ? "Conductor" : "Pasajero"}
                  </p>
                </div>
              </div>
              <Wallet className="h-8 w-8 text-primary-foreground/60" />
            </div>

            <div className="space-y-2">
              <p className="font-sans text-sm text-primary-foreground/80">Saldo disponible</p>
              <p className="font-serif font-bold text-4xl">${user.balance.toFixed(2)}</p>
            </div>

            <div className="flex gap-3 mt-6">
              <Dialog open={showRechargeDialog} onOpenChange={setShowRechargeDialog}>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="flex-1 font-sans font-semibold">
                    <Plus className="h-4 w-4 mr-2" />
                    Recargar
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-serif">Recargar Saldo</DialogTitle>
                    <DialogDescription className="font-sans">
                      Selecciona el método de pago y la cantidad a recargar
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount" className="font-sans font-medium">
                        Cantidad
                      </Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="amount"
                          type="number"
                          placeholder="0.00"
                          value={rechargeAmount}
                          onChange={(e) => setRechargeAmount(e.target.value)}
                          className="pl-10 font-sans"
                          min="10"
                          max="5000"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="font-sans font-medium">Método de pago</Label>
                      {rechargeOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setSelectedMethod(option.id as any)}
                          className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                            selectedMethod === option.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="text-primary">{option.icon}</div>
                            <div>
                              <p className="font-sans font-medium">{option.name}</p>
                              <p className="font-sans text-sm text-muted-foreground">{option.description}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      {[50, 100, 200, 500].map((amount) => (
                        <Button
                          key={amount}
                          variant="outline"
                          size="sm"
                          onClick={() => setRechargeAmount(amount.toString())}
                          className="flex-1 font-sans"
                        >
                          ${amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <DialogFooter>
                    <Button
                      onClick={handleRecharge}
                      disabled={!rechargeAmount || Number.parseFloat(rechargeAmount) < 10}
                      className="w-full font-sans font-semibold"
                    >
                      Recargar ${rechargeAmount || "0.00"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button
                variant="outline"
                className="flex-1 font-sans bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ArrowUpRight className="h-4 w-4 mr-2" />
                Enviar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats for Drivers */}
        {user.isDriver && (
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="font-sans text-sm text-muted-foreground">Ganancias Hoy</span>
                </div>
                <p className="font-serif font-bold text-2xl">$485.50</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Car className="h-5 w-5 text-primary" />
                  <span className="font-sans text-sm text-muted-foreground">Viajes Hoy</span>
                </div>
                <p className="font-serif font-bold text-2xl">12</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Historial de Transacciones</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {transactions.map((transaction, index) => (
                <div key={transaction.id}>
                  <div className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                    <div className="p-2 bg-muted rounded-full">{getTransactionIcon(transaction)}</div>
                    <div className="flex-1">
                      <p className="font-sans font-medium">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="font-sans text-sm text-muted-foreground">{formatDate(transaction.date)}</p>
                        {transaction.method && (
                          <>
                            <span className="text-muted-foreground">•</span>
                            <Badge variant="outline" className="font-sans text-xs">
                              {transaction.method === "card" && "Tarjeta"}
                              {transaction.method === "transfer" && "Transferencia"}
                              {transaction.method === "mobile" && "Pago móvil"}
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-sans font-semibold ${getTransactionColor(transaction)}`}>
                        {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                      </p>
                      <Badge
                        variant={transaction.status === "completed" ? "default" : "secondary"}
                        className="font-sans text-xs"
                      >
                        {transaction.status === "completed" && "Completado"}
                        {transaction.status === "pending" && "Pendiente"}
                        {transaction.status === "failed" && "Fallido"}
                      </Badge>
                    </div>
                  </div>
                  {index < transactions.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Driver Commission Info */}
        {user.isDriver && (
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Información de Comisiones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans font-medium">Comisión FlyXu</span>
                  <Badge variant="secondary" className="font-sans">
                    10%
                  </Badge>
                </div>
                <p className="font-sans text-sm text-muted-foreground">
                  Se cobra automáticamente al completar cada viaje
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="font-sans text-sm text-muted-foreground">Comisiones Esta Semana</p>
                  <p className="font-serif font-bold text-xl">$127.50</p>
                </div>
                <div className="text-center">
                  <p className="font-sans text-sm text-muted-foreground">Ganancias Netas</p>
                  <p className="font-serif font-bold text-xl">$1,147.50</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
