import React, { useState } from "react";
import { Quote, Star, ArrowLeft, ArrowRight } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  text: string;
  rating: number;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      name: "Micaela Quispe",
      role: "Fundadora",
      company: "Café Origen Cusco",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
      text: "Delegar el manejo de redes a High Publicity fue la mejor decisión comercial del año. Nos diseñaron un manual de marca impecable y sus videos mensuales han hecho que tengamos fila para entrar al café todas las tardes. ¡Se pagan solos!",
      rating: 5,
    },
    {
      name: "Carlos Mendoza",
      role: "Gerente General",
      company: "Inka Adventure Tours",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      text: "Habíamos contratado agencias en Lima que no entendían el mercado turístico cusqueño ni al público que nos visita. High Publicity domina el nicho, sus campañas de pauta publicitaria en Meta nos traen leads calificados todos los días y los reportes son ultra claros.",
      rating: 5,
    },
    {
      name: "Sofía Valdez",
      role: "Directora Creativa",
      company: "Arte Andino Boutique",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
      text: "El Paquete Esencial de Lanzamiento superó mis expectativas. Lograron captar la esencia de nuestra joyería artesanal en Cusco, redactaron un brief perfecto y la combinación de posts y videos mensuales le dio la sofisticación que buscábamos para nuestra marca.",
      rating: 5,
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#0A0A0A] py-20 border-t border-white/10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Background Decorative Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-lime-400/5 rounded-none blur-3xl -z-10"></div>

        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs uppercase tracking-widest font-mono font-extrabold text-lime-400 bg-lime-400/10 px-3.5 py-1.5 rounded-none border border-lime-400/20">
            Opinión de Nuestros Socios
          </span>
          <h2 className="text-3xl font-sans font-bold text-white uppercase tracking-tight">
            Clientes contentos, marcas que facturan.
          </h2>
        </div>

        {/* Testimonial Active Card */}
        <div className="bg-black border border-white/10 p-8 sm:p-10 rounded-none relative">
          {/* Quote Icon Background decoration */}
          <Quote className="absolute top-6 right-8 w-16 h-16 text-white/5 -z-0 pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Stars */}
            <div className="flex gap-1">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-lime-400 text-lime-400" />
              ))}
            </div>

            {/* Quote text */}
            <p className="text-[#F5F5F5]/90 font-sans text-base sm:text-lg leading-relaxed italic">
              "{testimonials[activeIndex].text}"
            </p>

            {/* Author info */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <img
                src={testimonials[activeIndex].image}
                alt={testimonials[activeIndex].name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-none object-cover border border-white/10"
              />
              <div>
                <p className="text-white font-sans font-bold text-sm uppercase tracking-wide">{testimonials[activeIndex].name}</p>
                <p className="text-xs text-white/40">
                  {testimonials[activeIndex].role} — <span className="text-lime-400 font-medium">{testimonials[activeIndex].company}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            className="p-3 bg-black border border-white/10 rounded-none text-white/60 hover:text-white hover:border-lime-400 transition-colors duration-200 cursor-pointer"
            title="Anterior"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <span className="text-xs font-mono text-white/40">
            {activeIndex + 1} DE {testimonials.length}
          </span>

          <button
            onClick={handleNext}
            className="p-3 bg-black border border-white/10 rounded-none text-white/60 hover:text-white hover:border-lime-400 transition-colors duration-200 cursor-pointer"
            title="Siguiente"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
