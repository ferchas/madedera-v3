import { Card, CardContent } from "@/components/ui/card"
import { Truck, Users, Wrench } from "lucide-react"

const services = [
  {
    icon: Users,
    title: "Venta Mayorista y Minorista",
    description: "Atendemos tanto a profesionales como a particulares con los mejores precios del mercado.",
  },
  {
    icon: Truck,
    title: "Entrega a Domicilio",
    description: "Servicio de transporte especializado para garantizar que tu madera llegue en perfectas condiciones.",
  },
  {
    icon: Wrench,
    title: "Asesoramiento Personalizado",
    description: "Nuestros expertos te ayudan a elegir la madera perfecta para tu proyecto específico.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-space-grotesk)]">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-[family-name:var(--font-dm-sans)]">
            Ofrecemos soluciones completas para todas tus necesidades de madera
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4 font-[family-name:var(--font-space-grotesk)]">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
