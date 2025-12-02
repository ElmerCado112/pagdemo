import { Smartphone, MessageCircle, Users, Bell, Clock, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const appFeatures = [
  {
    icon: MessageCircle,
    title: "Contacto Directo",
    description: "Comunícate instantáneamente con tu agente de seguridad asignado.",
  },
  {
    icon: Users,
    title: "Solicitar Refuerzos",
    description: "Pide elementos adicionales de seguridad con un solo toque.",
  },
  {
    icon: Bell,
    title: "Alertas en Tiempo Real",
    description: "Recibe notificaciones de incidentes y reportes al momento.",
  },
  {
    icon: Clock,
    title: "Historial de Servicios",
    description: "Accede al registro completo de rondines y eventos.",
  },
]

export function AppShowcase() {
  return (
    <section id="app" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="h-5 w-5 text-primary" />
              <span className="text-primary text-sm font-medium tracking-wider uppercase">Sentinel App</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-6">
              Tu seguridad en la palma de tu mano
            </h2>

            <p className="text-muted-foreground mb-8 text-pretty">
              Nuestra aplicación exclusiva para clientes te permite mantener comunicación directa con tu equipo de
              seguridad, solicitar elementos adicionales y recibir reportes en tiempo real, todo desde tu smartphone.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {appFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
                    <p className="text-muted-foreground text-xs mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M17.9 17.39c-.26.8-.96 1.53-1.88 1.53-.92 0-1.62-.73-1.88-1.53H9.87c-.26.8-.96 1.53-1.88 1.53s-1.62-.73-1.88-1.53H4v-1.5h2.11c.26-.8.96-1.53 1.88-1.53s1.62.73 1.88 1.53h4.26c.26-.8.96-1.53 1.88-1.53.92 0 1.62.73 1.88 1.53H20v1.5h-2.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
                App Store
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                Google Play
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3" />
            <div className="relative bg-card border border-border rounded-3xl p-4 shadow-2xl">
              <div className="bg-secondary rounded-2xl overflow-hidden">
                <div className="bg-primary/20 px-4 py-3 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground">Sentinel App</span>
                </div>
                <div className="p-4 space-y-4">
                  <div className="bg-card rounded-xl p-4 border border-border">
                    <p className="text-xs text-muted-foreground mb-2">Agente Asignado</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Roberto Méndez</p>
                        <p className="text-xs text-green-400">● En servicio</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="bg-primary text-primary-foreground rounded-xl p-4 text-center hover:bg-primary/90 transition-colors">
                      <MessageCircle className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-xs font-medium">Contactar</span>
                    </button>
                    <button className="bg-card border border-border rounded-xl p-4 text-center hover:border-primary/50 transition-colors">
                      <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                      <span className="text-xs font-medium text-foreground">Solicitar Más</span>
                    </button>
                  </div>

                  <div className="bg-card rounded-xl p-4 border border-border">
                    <p className="text-xs text-muted-foreground mb-2">Último Reporte</p>
                    <p className="text-sm text-foreground">Rondín completado - Área Norte</p>
                    <p className="text-xs text-muted-foreground mt-1">Hace 15 minutos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
