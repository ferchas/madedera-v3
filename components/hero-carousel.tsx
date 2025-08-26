"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/lumber-warehouse-with-stacked-wood-planks.png",
    title: "Madera de Calidad Premium",
    subtitle: "Especialistas en venta mayorista y minorista",
    cta: "Ver Catálogo",
  },
  {
    image: "/modern-furniture-made-from-quality-wood.png",
    title: "Para Todos Tus Proyectos",
    subtitle: "Desde construcción hasta mueblería fina",
    cta: "Explorar Productos",
  },
  {
    image: "/lumber-company-interior-with-organized-wood-sectio.png",
    title: "Asesoramiento Personalizado",
    subtitle: "Más de 25 años de experiencia",
    cta: "Contactar Expertos",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="inicio" className="relative h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative h-full flex items-center justify-center text-center text-white">
            <div className="max-w-4xl px-4">
              <h2 className="text-5xl md:text-6xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
                {slide.title}
              </h2>
              <p className="text-xl md:text-2xl mb-8 font-[family-name:var(--font-dm-sans)]">{slide.subtitle}</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
