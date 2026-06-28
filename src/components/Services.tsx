import React, { useState } from "react";
import { Check, ShieldCheck, Flame, Zap, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import { Package } from "../types";

interface ServicesProps {
  onSelectPackage: (pkg: Package) => void;
}

export const PACKAGES: Package[] = [
  {
    id: "essential",
    name: "Paquete Esencial (Lanzamiento)",
    badge: "Ideal para Nuevos Negocios",
    price: "S/. 490",
    description: "Establece bases sólidas y profesionales para el debut digital de tu marca.",
    features: [
      "Creación completa del manual de identidad de marca",
      "Redacción del brief de comunicación estratégico",
      "Creación y optimización de perfiles en Redes Sociales",
      "Manejo, monitoreo y control básico de redes",
      "4 posts estáticos mensuales de alto impacto visual",
      "4 videos de alta calidad mensuales (Reels / TikToks)",
      "Soporte técnico vía WhatsApp corporativo"
    ],
    recommended: false,
    color: "bg-white/5 border-t-2 border-white/20 text-[#F5F5F5] rounded-none"
  },
  {
    id: "growth",
    name: "Paquete Crecimiento (Acelerador)",
    badge: "El Más Vendido de la Agencia",
    price: "S/. 890",
    description: "Para negocios que buscan acelerar su visibilidad y generar clientes de forma constante.",
    features: [
      "Todo lo del plan Esencial",
      "Manejo y optimización continua de Redes Sociales",
      "Servicios SEO para posicionamiento de marca",
      "1 campaña de pauta publicitaria (Meta Ads o TikTok Ads)",
      "8 posts estáticos mensuales con copywriting persuasivo",
      "8 videos dinámicos y audiovisuales de alta calidad",
      "Reporte mensual detallado de métricas y crecimiento"
    ],
    recommended: true,
    color: "bg-lime-400 border-t-2 border-black text-black relative rounded-none"
  },
  {
    id: "premium",
    name: "Paquete Premium (Escala Total)",
    badge: "Control Absoluto & ROI Máximo",
    price: "S/. 1690",
    description: "Delegación absoluta y una maquinaria publicitaria imparable enfocada en cerrar ventas.",
    features: [
      "Gestión completa de redes por un Community Manager dedicado",
      "Servicios SEO avanzados (SEO Local y web optimizada)",
      "4 campañas de pauta publicitaria mensuales optimizadas",
      "16 posts estáticos mensuales diseñados para conversión",
      "16 videos profesionales (Guionizados, editados de alta gama)",
      "Monitoreo diario de comentarios, mensajes directos e inbox",
      "Reporte semanal de conversiones, leads y ROI"
    ],
    recommended: false,
    color: "bg-white/5 border-t-2 border-white/20 text-[#F5F5F5] rounded-none"
  }
];

export default function Services({ onSelectPackage }: ServicesProps) {
  // Interactive Needs Calculator state
  const [numPosts, setNumPosts] = useState<number>(6);
  const [numVideos, setNumVideos] = useState<number>(6);
  const [needsAds, setNeedsAds] = useState<boolean>(true);

  // Simple recommendation algorithm based on sliders
  const getCalculatedRecommendation = () => {
    const totalContent = numPosts + numVideos;
    if (totalContent <= 8 && !needsAds) {
      return PACKAGES[0]; // Esencial
    } else if (totalContent <= 18) {
      return PACKAGES[1]; // Crecimiento
    } else {
      return PACKAGES[2]; // Premium
    }
  };

  const recommendedPackage = getCalculatedRecommendation();

  return (
    <div className="bg-[#0A0A0A] py-20 border-t border-white/10" id="servicios">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-mono font-extrabold text-lime-400 bg-lime-400/10 px-3.5 py-1.5 rounded-none border border-lime-400/20">
            Nuestros Paquetes y Estrategias
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white uppercase tracking-tight">
            Planes de marketing a tu medida, diseñados para vender más.
          </h2>
          <p className="text-white/60 font-sans text-base leading-relaxed">
            Sin contratos de permanencia abusivos ni sorpresas. Elige el nivel de aceleramiento que tu marca necesita hoy para conquistar el mercado de Cusco.
          </p>
        </div>

        {/* Dynamic Interactive Calculator Widget */}
        <div className="mb-20 bg-black border border-white/10 rounded-none p-6 sm:p-8 max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-lime-400/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left sliders */}
            <div className="md:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-lime-400" />
                <h3 className="text-white font-sans font-bold uppercase tracking-wider text-lg">Asistente Inteligente de Presupuesto</h3>
              </div>
              <p className="text-white/60 text-xs font-sans leading-relaxed">
                Mueve los sliders de acuerdo al volumen de contenido que imaginas para tus redes este mes. Nuestro algoritmo sugerirá el plan idóneo para ti.
              </p>

              {/* Slider 1: Static Posts */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/50 font-semibold uppercase tracking-wider">Diseños Estáticos / Carruseles Mensuales:</span>
                  <span className="text-lime-400 font-bold">{numPosts} posts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={numPosts}
                  onChange={(e) => setNumPosts(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 appearance-none cursor-pointer accent-lime-400"
                />
              </div>

              {/* Slider 2: Videos */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/50 font-semibold uppercase tracking-wider">Videos Profesionales / Reels / TikToks:</span>
                  <span className="text-lime-400 font-bold">{numVideos} videos</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={numVideos}
                  onChange={(e) => setNumVideos(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 appearance-none cursor-pointer accent-lime-400"
                />
              </div>

              {/* Ads Toggle */}
              <div className="flex items-center justify-between p-3.5 bg-[#0A0A0A] rounded-none border border-white/10">
                <div className="space-y-1 pr-4">
                  <span className="text-xs text-white font-bold block uppercase tracking-wider">¿Necesitas pauta publicitaria pagada?</span>
                  <span className="text-[11px] text-white/40 block">Esencial para crecer exponencialmente en Cusco hoy.</span>
                </div>
                <button
                  onClick={() => setNeedsAds(!needsAds)}
                  className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${
                    needsAds ? "bg-lime-400" : "bg-white/10"
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full bg-black transition-all ${
                    needsAds ? "translate-x-6" : "translate-x-0"
                  }`}></div>
                </button>
              </div>
            </div>

            {/* Right recommendation card */}
            <div className="md:col-span-5 bg-[#0A0A0A] rounded-none p-5 border border-white/10 flex flex-col justify-between h-full relative">
              <div className="absolute -top-3 left-6 bg-lime-400 text-black text-[9px] font-mono font-black uppercase tracking-widest px-2.5 py-0.5 rounded-none">
                Plan Recomendado
              </div>
              
              <div className="space-y-3">
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-mono">Recomendación Personalizada</p>
                <p className="text-white font-sans font-bold uppercase tracking-wide text-xl leading-tight">
                  {recommendedPackage.name}
                </p>
                <p className="text-3xl font-sans font-black text-lime-400">
                  {recommendedPackage.price} <span className="text-xs text-white/50 font-normal">/ mes</span>
                </p>
                <p className="text-white/60 text-xs leading-relaxed">
                  {recommendedPackage.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 mt-4">
                <button
                  onClick={() => onSelectPackage(recommendedPackage)}
                  className="w-full flex items-center justify-center gap-1.5 bg-lime-400 hover:bg-white text-black text-xs uppercase tracking-widest font-bold py-3.5 px-4 rounded-none transition-colors duration-200"
                >
                  <span>Contratar Plan Seleccionado</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 ${pkg.color}`}
            >
              {pkg.recommended && (
                <div className="absolute -top-4 right-6 bg-black text-lime-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 border border-lime-400 flex items-center gap-1 z-10">
                  <Flame className="w-4 h-4 fill-lime-400 text-lime-400" />
                  <span>Más Popular</span>
                </div>
              )}

              {/* Package Top */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className={`text-[10px] font-bold uppercase tracking-widest font-mono ${
                    pkg.recommended ? "text-black/60" : "text-lime-400"
                  }`}>
                    {pkg.badge}
                  </span>
                  <h3 className={`text-2xl font-sans font-bold uppercase tracking-tight ${
                    pkg.recommended ? "text-black" : "text-white"
                  }`}>
                    {pkg.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-sans font-black ${
                    pkg.recommended ? "text-black" : "text-white"
                  }`}>
                    {pkg.price}
                  </span>
                  <span className={`text-sm font-sans ${
                    pkg.recommended ? "text-black/60" : "text-white/40"
                  }`}>/ mes sin contratos</span>
                </div>

                <p className={`text-sm leading-relaxed font-sans ${
                  pkg.recommended ? "text-black/80" : "text-white/60"
                }`}>
                  {pkg.description}
                </p>

                <div className={`h-[1px] my-4 ${
                  pkg.recommended ? "bg-black/15" : "bg-white/10"
                }`}></div>

                {/* Features List */}
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className={`flex items-start gap-2.5 text-xs ${
                      pkg.recommended ? "text-black/90" : "text-[#F5F5F5]/80"
                    }`}>
                      <div className={`flex-shrink-0 w-4 h-4 rounded-none flex items-center justify-center mt-0.5 ${
                        pkg.recommended ? "bg-black/10 text-black" : "bg-white/5 border border-white/10 text-lime-400"
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="leading-tight font-sans">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className={`pt-8 mt-8 border-t ${
                pkg.recommended ? "border-black/15" : "border-white/10"
              }`}>
                {pkg.recommended ? (
                  <button
                    id={`btn-select-${pkg.id}`}
                    onClick={() => onSelectPackage(pkg)}
                    className="w-full font-sans font-bold text-xs uppercase tracking-widest py-4 px-4 bg-black text-lime-400 hover:bg-neutral-900 transition-colors duration-200 flex items-center justify-center gap-2 rounded-none cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Contratar Paquete</span>
                  </button>
                ) : (
                  <button
                    id={`btn-select-${pkg.id}`}
                    onClick={() => onSelectPackage(pkg)}
                    className="w-full font-sans font-bold text-xs uppercase tracking-widest py-4 px-4 bg-lime-400 text-black hover:bg-white transition-colors duration-200 flex items-center justify-center gap-2 rounded-none cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Contratar Paquete</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Satisfaction / Guarantee trust element */}
        <div className="mt-16 bg-black border border-white/10 rounded-none p-5 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <ShieldCheck className="w-12 h-12 text-lime-400 flex-shrink-0" />
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-wider">Garantía High Publicity de Lanzamiento</p>
            <p className="text-white/60 text-xs leading-relaxed mt-1">
              Trabajamos con cronogramas estrictos aprobados por ti. Si tu primer post o video no se entrega en la fecha acordada, te bonificamos con 2 publicaciones adicionales sin costo.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
