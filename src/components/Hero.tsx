import React, { useState } from "react";
import { Sparkles, ArrowRight, Play, CheckCircle2, TrendingUp, Sparkle } from "lucide-react";

interface HeroProps {
  onOpenBrief: () => void;
  onScrollToPackages: () => void;
}

export default function Hero({ onOpenBrief, onScrollToPackages }: HeroProps) {
  const [activeFilter, setActiveFilter] = useState<'cinematic' | 'viral' | 'aesthetic'>('cinematic');

  // Interactive dynamic content filters representing High Publicity's high quality audiovisual output
  const videoPreviews = {
    cinematic: {
      title: "Cusco Coffee Brand - Campaña Identidad",
      tag: "Cinemático / Marca",
      duration: "0:15",
      metrics: "+140% Alcance Orgánico",
      color: "from-amber-500 to-yellow-600",
      vibe: "Tonos cálidos, molienda de grano de café orgánico cusqueño a cámara lenta, iluminación de estudio, voz en off emotiva."
    },
    viral: {
      title: "La Bodeguita Imperial - Campaña Tráfico",
      tag: "Viral / Dinámico",
      duration: "0:30",
      metrics: "+45K Interacciones en TikTok",
      color: "from-fuchsia-500 to-pink-600",
      vibe: "Cortes ultra rápidos al ritmo del beat, ganchos visuales en los primeros 3 segundos, textos flotantes color neón, transiciones modernas."
    },
    aesthetic: {
      title: "Andean Adventure Cusco - Campaña Conversión",
      tag: "Estético / Aspiracional",
      duration: "0:20",
      metrics: "84 Leads Cualificados",
      color: "from-lime-400 to-emerald-600",
      vibe: "Tomas majestuosas con drone en el Valle Sagrado, colores fríos y profundos bien balanceados, diseño de sonido envolvente."
    }
  };

  return (
    <div className="relative bg-[#0A0A0A] overflow-hidden pt-12 pb-20 md:py-28" id="inicio">
      {/* Background ambient glows - Lime-400 theme */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-l from-lime-400 to-transparent"></div>
      </div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Copywriting Section */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-widest rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-lime-400 fill-lime-400" />
              <span>Cusco, Perú</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sans font-bold leading-[0.9] tracking-tighter uppercase text-white">
              Hacemos que <br /><span className="text-lime-400 italic">Cusco hable</span> <br />de tu marca.
            </h1>

            <p className="text-lg text-white/60 font-sans font-normal leading-relaxed max-w-2xl">
              De una marca invisible a una presencia digital magnética. Creamos contenido audiovisual dinámico de alta calidad, profesionalizamos tu identidad visual y escalamos tus redes sociales con pauta publicitaria optimizada. Diseñado exclusivamente para emprendedores cusqueños.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="hero-cta-brief"
                onClick={onOpenBrief}
                className="flex items-center justify-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-none transition-colors duration-200 active:scale-95"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Crear Propuesta con IA Gratis</span>
              </button>

              <button
                id="hero-cta-packages"
                onClick={onScrollToPackages}
                className="flex items-center justify-center gap-2 border border-white/20 bg-transparent hover:bg-white/10 text-white font-sans font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-none transition-colors duration-200"
              >
                <span>Ver Paquetes de Redes</span>
                <ArrowRight className="w-4 h-4 text-lime-400" />
              </button>
            </div>

            {/* Quick Proof Trust Indicators */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl sm:text-4xl font-sans font-black text-lime-400 tracking-tight">150+</p>
                <p className="text-[10px] text-white/50 uppercase font-mono tracking-widest mt-1">Pymes Impulsadas</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">5M+</p>
                <p className="text-[10px] text-white/50 uppercase font-mono tracking-widest mt-1">Reproducciones</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-sans font-black text-lime-400 italic tracking-tight">100%</p>
                <p className="text-[10px] text-white/50 uppercase font-mono tracking-widest mt-1">Contenido Original</p>
              </div>
            </div>
          </div>

          {/* Interactive Audiovisual Simulator Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-none bg-lime-400/20 blur-xl opacity-30"></div>
            
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-none p-4 shadow-2xl">
              {/* Simulator Header / Topbar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-white/20"></span>
                  <span className="w-3 h-3 rounded-full bg-white/10"></span>
                  <span className="w-3 h-3 rounded-full bg-white/5"></span>
                </div>
                <div className="px-3 py-0.5 bg-white/5 rounded-none border border-white/10">
                  <span className="text-[9px] font-mono text-lime-400 tracking-widest uppercase">AUDIOVISUAL_ENGINE.v2</span>
                </div>
              </div>

              {/* Dynamic Simulated Video Screen */}
              <div className="relative bg-black rounded-none overflow-hidden aspect-[4/5] my-4 flex flex-col justify-between p-4 group border border-white/5">
                {/* Simulated Overlay Filter Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${videoPreviews[activeFilter].color} opacity-15 group-hover:opacity-25 transition-all duration-700`}></div>
                
                {/* Subtle digital raster/scanline effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none"></div>

                {/* Video Info Tag */}
                <div className="relative z-10 flex justify-between items-start">
                  <span className="bg-black/90 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-none border border-white/10 flex items-center gap-1">
                    <Sparkle className="w-3 h-3 text-lime-400 fill-lime-400" />
                    {videoPreviews[activeFilter].tag}
                  </span>
                  <span className="bg-lime-400 text-black text-[9px] font-mono font-black tracking-widest px-2 py-0.5 rounded-none flex items-center gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping"></span>
                    PRODUCCIÓN HIGH
                  </span>
                </div>

                {/* Simulated play button centerpiece */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-none bg-lime-400/20 backdrop-blur-sm border border-lime-400/40 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-lime-400 fill-lime-400 ml-1" />
                  </div>
                </div>

                {/* Video Description Overlay */}
                <div className="relative z-10 bg-black/90 backdrop-blur-md p-3.5 rounded-none border border-white/10 space-y-1">
                  <p className="text-white text-xs font-bold uppercase tracking-wider">
                    {videoPreviews[activeFilter].title}
                  </p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    <strong className="text-lime-400">Vibe de Producción:</strong> {videoPreviews[activeFilter].vibe}
                  </p>
                  <div className="flex justify-between items-center pt-2 text-[10px] border-t border-white/10 mt-2">
                    <span className="text-lime-400 font-mono font-bold flex items-center gap-1 uppercase tracking-wider">
                      <TrendingUp className="w-3 h-3" />
                      {videoPreviews[activeFilter].metrics}
                    </span>
                    <span className="text-white/40 font-mono">Duración: {videoPreviews[activeFilter].duration}s</span>
                  </div>
                </div>
              </div>

              {/* Selector Tabs (Interactive) */}
              <div className="space-y-2">
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest text-center">
                  Toca para previsualizar nuestro estilo de producción
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(videoPreviews) as Array<keyof typeof videoPreviews>).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`py-2 px-1 text-center rounded-none text-xs font-bold uppercase tracking-widest transition-all border ${
                        activeFilter === filter
                          ? "bg-lime-400 text-black border-lime-400"
                          : "bg-black text-[#F5F5F5]/60 border-white/10 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {filter === 'cinematic' ? 'Cinemático' : filter === 'viral' ? 'Viral' : 'Estético'}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
