import { Shield, Building2, Calendar, Home, Users, Eye } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Seguridad Corporativa",
    description:
      "Protección integral para oficinas, plantas industriales y centros comerciales con personal capacitado y sistemas de vigilancia.",
  },
  {
    icon: Calendar,
    title: "Seguridad para Eventos",
    description:
      "Coordinación de seguridad para eventos públicos y privados, conciertos, conferencias y reuniones empresariales.",
  },
  {
    icon: Home,
    title: "Seguridad Residencial",
    description:
      "Vigilancia y protección para fraccionamientos, condominios y residencias privadas las 24 horas del día.",
  },
  {
    icon: Users,
    title: "Escoltas Ejecutivos",
    description:
      "Personal de protección altamente entrenado para ejecutivos, personalidades públicas y traslado de valores.",
  },
  {
    icon: Eye,
    title: "Monitoreo CCTV",
    description:
      "Centro de monitoreo con tecnología de punta para vigilancia remota y respuesta inmediata ante incidentes.",
  },
  {
    icon: Shield,
    title: "Consultoría de Seguridad",
    description: "Análisis de riesgos, auditorías de seguridad y diseño de planes de protección personalizados.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Nuestros Servicios</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 text-balance">
            Soluciones de seguridad a tu medida
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty">
            Ofrecemos una amplia gama de servicios diseñados para proteger lo que más importa, adaptándonos a las
            necesidades específicas de cada cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
