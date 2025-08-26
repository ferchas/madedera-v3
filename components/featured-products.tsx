import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const products = [
  {
    image: "/oak-wood-planks-stacked.png",
    name: "Roble Premium",
    category: "Madera Noble",
    price: "Desde $45/m²",
    description:
      "Roble de primera calidad, ideal para suelos y mueblería fina.",
  },
  {
    image: "/pine-wood-boards-construction.png",
    name: "Pino Construcción",
    category: "Madera Estructural",
    price: "Desde $18/m²",
    description: "Pino tratado perfecto para estructuras y construcción.",
  },
  {
    image: "/cedar-wood-panels-aromatic.png",
    name: "Cedro Aromático",
    category: "Madera Especial",
    price: "Desde $65/m²",
    description: "Cedro natural con propiedades aromáticas y repelentes.",
  },
  {
    image: "/walnut-wood-luxury-furniture.png",
    name: "Nogal Europeo",
    category: "Madera de Lujo",
    price: "Desde $85/m²",
    description: "Nogal seleccionado para proyectos de alta gama.",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-space-grotesk)]">
            Productos Destacados
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-[family-name:var(--font-dm-sans)]">
            Descubre nuestra selección de maderas de la más alta calidad
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-2 font-[family-name:var(--font-space-grotesk)]">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)]">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {product.price}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Cotizar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Ver Catálogo Completo
          </Button>
        </div>
      </div>
    </section>
  );
}
