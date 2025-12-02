import { Shield, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-16">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/dark-professional-security-guard-silhouette-citysc.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Seguridad Privada Profesional
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
            Protección integral para lo que más importa
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl text-pretty">
            Más de 15 años brindando servicios de seguridad privada a empresas, eventos y residencias. Tecnología de
            vanguardia y personal altamente capacitado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <a href="#contacto">
                Solicitar Cotización
                <ChevronRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#servicios">Conocer Servicios</a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-foreground">500+</p>
              <p className="text-sm text-muted-foreground mt-1">Clientes Activos</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-foreground">15+</p>
              <p className="text-sm text-muted-foreground mt-1">Años de Experiencia</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-foreground">24/7</p>
              <p className="text-sm text-muted-foreground mt-1">Monitoreo Activo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
