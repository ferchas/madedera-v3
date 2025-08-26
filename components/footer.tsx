import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Maderera Pro</h3>
            <p className="mb-6 font-[family-name:var(--font-dm-sans)]">
              Tu socio de confianza en madera de calidad. Especialistas en venta mayorista y minorista con más de 25
              años de experiencia.
            </p>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" className="p-2 bg-transparent">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2 bg-transparent">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2 bg-transparent">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Enlaces Rápidos</h4>
            <ul className="space-y-3 font-[family-name:var(--font-dm-sans)]">
              <li>
                <a href="#inicio" className="hover:text-primary transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-primary transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="hover:text-primary transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Política de Privacidad
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Contacto</h4>
            <div className="space-y-4 font-[family-name:var(--font-dm-sans)]">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary" />
                <div>
                  <p>Calle Industrial 123</p>
                  <p>28001 Madrid, España</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <p>+34 123 456 789</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <p>info@madererapro.es</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 mt-0.5 text-primary" />
                <div>
                  <p>Lun - Vie: 8:00 - 18:00</p>
                  <p>Sáb: 9:00 - 14:00</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Newsletter</h4>
            <p className="mb-4 font-[family-name:var(--font-dm-sans)]">
              Recibe ofertas especiales y novedades directamente en tu email.
            </p>
            <div className="space-y-3">
              <Input type="email" placeholder="Tu email" className="bg-background text-foreground" />
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Suscribirse</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 text-center">
          <p className="font-[family-name:var(--font-dm-sans)]">© 2024 Maderera Pro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
