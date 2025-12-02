"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactInfo = [
  {
    icon: MapPin,
    title: "Dirección",
    content: "Av. Reforma 1500, Col. Centro, Ciudad de México",
  },
  {
    icon: Phone,
    title: "Teléfono",
    content: "+52 (55) 1234-5678",
  },
  {
    icon: Mail,
    title: "Email",
    content: "contacto@sentinel-security.mx",
  },
  {
    icon: Clock,
    title: "Horario de Atención",
    content: "24 horas, 7 días a la semana",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contacto" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Contacto</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 text-balance">
            Estamos listos para protegerte
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty">
            Contáctanos para una evaluación gratuita de tus necesidades de seguridad. Nuestro equipo de expertos te
            brindará una solución personalizada.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-secondary/50 border border-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-2">¿Necesitas asistencia inmediata?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Nuestro centro de operaciones está disponible las 24 horas para emergencias.
              </p>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Phone className="h-4 w-4" />
                Línea de Emergencia: 800-SENTINEL
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-secondary/50 border border-border rounded-lg p-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+52 (55) 1234-5678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Empresa (opcional)</Label>
                <Input
                  id="company"
                  placeholder="Nombre de tu empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensaje</Label>
              <Textarea
                id="message"
                placeholder="Cuéntanos sobre tus necesidades de seguridad..."
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            <Button type="submit" className="w-full gap-2">
              <Send className="h-4 w-4" />
              Enviar Solicitud
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
