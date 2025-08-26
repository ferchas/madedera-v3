import { Card, CardContent } from "@/components/ui/card"

const milestones = [
  { year: "1998", title: "Fundación", description: "Inicio como pequeña carpintería familiar" },
  { year: "2005", title: "Expansión", description: "Apertura del primer almacén mayorista" },
  { year: "2012", title: "Modernización", description: "Incorporación de maquinaria de última generación" },
  { year: "2020", title: "Sostenibilidad", description: "Certificación FSC y compromiso ecológico" },
  { year: "2024", title: "Liderazgo", description: "Referente regional en madera de calidad" },
]

export function AboutSection() {
  return (
    <section id="sobre-nosotros" className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">
              Más de 25 Años de Experiencia
            </h2>
            <p className="text-lg mb-8 opacity-90 font-[family-name:var(--font-dm-sans)]">
              Desde nuestros humildes comienzos como carpintería familiar, hemos crecido hasta convertirnos en uno de
              los proveedores de madera más confiables de la región. Nuestro compromiso con la calidad y la
              sostenibilidad nos ha permitido construir relaciones duraderas con nuestros clientes.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-secondary mb-2">500+</h3>
                <p className="opacity-90">Proyectos Completados</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-secondary mb-2">50+</h3>
                <p className="opacity-90">Tipos de Madera</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Nuestra Historia</h3>
            {milestones.map((milestone, index) => (
              <Card key={index} className="bg-background/10 border-background/20">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary text-foreground px-3 py-1 rounded-full text-sm font-bold">
                      {milestone.year}
                    </div>
                    <div>
                      <h4 className="font-bold text-background mb-1">{milestone.title}</h4>
                      <p className="text-background/80 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
