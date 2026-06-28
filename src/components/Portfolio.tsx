import React, { useState } from "react";
import { Sparkles, Play, TrendingUp, Heart, Eye, Target, MapPin } from "lucide-react";
import { Campaign } from "../types";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  const categories = [
    { id: "todos", label: "Todos los Éxitos" },
    { id: "audiovisual", label: "Producción Audiovisual" },
    { id: "identidad", label: "Identidad & Marca" },
    { id: "social", label: "Social Media & Ads" },
  ];

  const campaigns: Campaign[] = [
    {
      id: "bodeguita",
      clientName: "La Bodeguita Imperial",
      category: "audiovisual",
      description: "Producción de 12 Reels de alta velocidad con foco en la gastronomía cusqueña fusión. Logramos cautivar tanto a locales como a turistas.",
      imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop",
      aspect: "Video / Reels Dinámicos",
      stats: [
        { label: "Vistas Totales", value: "+320K" },
        { label: "Reservas WhatsApp", value: "+180%" },
        { label: "Compartidos", value: "4.5K" }
      ]
    },
    {
      id: "andean",
      clientName: "Andean Coffee Roasters",
      category: "identidad",
      description: "Diseño completo de manual de identidad de marca, empaques y sesión fotográfica premium de granos orgánicos cosechados en Quillabamba.",
      imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600&auto=format&fit=crop",
      aspect: "Manual de Marca & Foto",
      stats: [
        { label: "Posicionamiento", value: "Premium" },
        { label: "Nuevos Distribuidores", value: "8" },
        { label: "Fidelización", value: "+95%" }
      ]
    },
    {
      id: "valle",
      clientName: "Valle Sagrado Retreats",
      category: "social",
      description: "Campaña de pauta publicitaria en Meta Ads (Instagram/Facebook) segmentada para turismo receptivo de alta gama y yoga retreats.",
      imageUrl: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=600&auto=format&fit=crop",
      aspect: "Pauta Ads / Conversión",
      stats: [
        { label: "Costo por Lead", value: "S/. 2.10" },
        { label: "Retorno de Inversión", value: "4.2x ROI" },
        { label: "Leads Registrados", value: "350" }
      ]
    },
    {
      id: "cusco_tours",
      clientName: "Inka Expedition Cusco",
      category: "social",
      description: "Estrategia integral de SEO local, optimización de ficha de Google Business Profile y producción de videos informativos de consejos para Machu Picchu.",
      imageUrl: "https://images.unsplash.com/photo-1587590227264-0ac64bc63c22?q=80&w=600&auto=format&fit=crop",
      aspect: "SEO Local & Contenido",
      stats: [
        { label: "Posición Google", value: "Top 3 Cusco" },
        { label: "Llamadas de Clientes", value: "+210%" },
        { label: "Vistas de Perfil", value: "18K/mes" }
      ]
    }
  ];

  const filteredCampaigns = activeCategory === "todos" 
    ? campaigns 
    : campaigns.filter(c => c.category === activeCategory);

  return (
    <div className="bg-[#0A0A0A] py-20 border-t border-white/10" id="portafolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-4">
            <span className="text-xs uppercase tracking-widest font-mono font-extrabold text-lime-400 bg-lime-400/10 px-3.5 py-1.5 rounded-none border border-lime-400/20">
              Casos de Éxito Locales
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white uppercase tracking-tight">
              Campañas que conquistan mentes y billeteras.
            </h2>
            <p className="text-white/60 text-sm font-sans">
              Echa un vistazo a cómo ayudamos a marcas reales de Cusco a escalar sus redes y aumentar su facturación con contenido dinámico.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-none text-xs font-bold uppercase tracking-widest transition-all border ${
                  activeCategory === cat.id
                    ? "bg-lime-400 border-lime-400 text-black"
                    : "bg-black border-white/10 text-white/60 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCampaigns.map((camp) => (
            <div
              key={camp.id}
              className="group bg-black border border-white/10 rounded-none overflow-hidden hover:border-lime-400 transition-all duration-300 flex flex-col cursor-pointer"
              onClick={() => setSelectedCampaign(camp)}
            >
              {/* Image & Overlay */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0A]">
                <img
                  src={camp.imageUrl}
                  alt={camp.clientName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                
                {/* Visual Label Tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-black border border-white/10 text-lime-400 text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-none">
                    {camp.aspect}
                  </span>
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-white/50 text-xs font-sans font-bold">
                    <MapPin className="w-3.5 h-3.5 text-lime-400" />
                    <span>CUSCO, PERÚ</span>
                  </div>
                  <h3 className="text-xl font-sans font-bold uppercase text-white">{camp.clientName}</h3>
                  <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                    {camp.description}
                  </p>
                </div>

                {/* Stats row */}
                <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2">
                  {camp.stats.map((st, i) => (
                    <div key={i} className="text-center">
                      <p className="text-lime-400 font-sans font-bold text-base">{st.value}</p>
                      <p className="text-[9px] font-mono uppercase text-white/40 tracking-widest mt-0.5">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio Modal for Details */}
        {selectedCampaign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm">
            <div className="bg-black border border-white/10 rounded-none max-w-2xl w-full p-6 relative overflow-hidden max-h-[90vh] overflow-y-auto">
              {/* Decorative top strip */}
              <div className="absolute top-0 inset-x-0 h-1 bg-lime-400"></div>

              <div className="space-y-6 pt-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-[#0A0A0A] text-lime-400 text-[10px] font-mono font-bold px-2.5 py-1 border border-white/10 rounded-none uppercase tracking-widest">
                      {selectedCampaign.aspect}
                    </span>
                    <h3 className="text-2xl font-sans font-bold text-white uppercase mt-2">
                      {selectedCampaign.clientName}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedCampaign(null)}
                    className="px-3 py-1.5 rounded-none bg-[#0a0a0a] text-white/60 hover:text-white text-xs font-mono border border-white/10 cursor-pointer transition-colors"
                  >
                    Cerrar (ESC)
                  </button>
                </div>

                {/* Cover Image in Modal */}
                <div className="rounded-none overflow-hidden aspect-video bg-[#0A0A0A] relative border border-white/10">
                  <img
                    src={selectedCampaign.imageUrl}
                    alt={selectedCampaign.clientName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-none bg-lime-400 text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Case Study Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2 bg-[#0A0A0A] p-4 rounded-none border border-white/10">
                    <h4 className="text-lime-400 font-bold text-xs uppercase tracking-widest font-mono flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      Reto Comercial
                    </h4>
                    <p className="text-white/60 text-xs leading-relaxed">
                      El cliente contaba con excelentes servicios y productos físicos en Cusco, pero su presencia digital se sentía desactualizada, con fotos de baja calidad y reels poco dinámicos que no generaban conversión.
                    </p>
                  </div>

                  <div className="space-y-2 bg-[#0A0A0A] p-4 rounded-none border border-white/10">
                    <h4 className="text-lime-400 font-bold text-xs uppercase tracking-widest font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Estrategia High Publicity
                    </h4>
                    <p className="text-white/60 text-xs leading-relaxed">
                      Desarrollamos una parrilla audiovisual ágil de reels dinámicos de 15 segundos y optimizamos su canal de conversión vía WhatsApp Business con un embudo automatizado y pauta Meta Ads dirigida.
                    </p>
                  </div>
                </div>

                {/* Stats detail */}
                <div className="space-y-3">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-mono font-bold text-center">Resultados de Crecimiento Validados</p>
                  <div className="grid grid-cols-3 gap-3">
                    {selectedCampaign.stats.map((st, index) => (
                      <div key={index} className="bg-[#0A0A0A] p-4 rounded-none text-center border border-white/10">
                        <p className="text-2xl font-sans font-bold text-lime-400">{st.value}</p>
                        <p className="text-[9px] font-mono uppercase text-white/40 tracking-widest mt-0.5">{st.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 text-center">
                  <p className="text-white/40 text-xs font-sans">
                    ¿Quieres lograr resultados similares en Cusco?
                  </p>
                  <p className="text-lime-400 text-xs font-bold uppercase tracking-widest mt-2 cursor-pointer inline-block border-b border-lime-400/30 hover:border-lime-400 transition-colors" onClick={() => setSelectedCampaign(null)}>
                    Conversemos sobre tu marca hoy mismo
                  </p>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
