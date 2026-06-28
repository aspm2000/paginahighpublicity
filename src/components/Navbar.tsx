import React, { useState } from "react";
import { Sparkles, Menu, X, BookOpen, MapPin, Phone } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showExpertPanel: boolean;
  setShowExpertPanel: (show: boolean) => void;
  onOpenBrief: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  showExpertPanel,
  setShowExpertPanel,
  onOpenBrief,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "servicios", label: "Servicios" },
    { id: "portafolio", label: "Portafolio" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
      {/* Top micro-bar for Cusco location & contact with lime-400 accent */}
      <div className="bg-black text-[#F5F5F5] text-xs py-1.5 px-4 font-sans flex flex-col sm:flex-row justify-between items-center gap-2 border-b border-white/5">
        <div className="flex items-center gap-1.5 font-medium">
          <MapPin className="w-3.5 h-3.5 text-lime-400 animate-pulse" />
          <span className="opacity-80">Av. Bolognesi 111, Cusco (A la vuelta de la pizzería)</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 opacity-80">
            <Phone className="w-3.5 h-3.5 text-lime-400" /> +51 984 123 456
          </span>
          <span className="bg-lime-400/10 text-lime-400 border border-lime-400/20 px-2 py-0.5 rounded-none text-[10px] uppercase tracking-widest font-mono font-bold">
            Yape / Transferencia Disponible
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Artistic Flair (rotated lime square with H) */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-8 h-8 bg-lime-400 rounded-sm rotate-45 flex items-center justify-center">
              <span className="text-black font-black text-lg -rotate-45">H</span>
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase text-white">
              HIGH <span className="text-lime-400 italic">PUBLICITY</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setShowExpertPanel(false);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className={`px-4 py-2 rounded-none font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === item.id && !showExpertPanel
                    ? "text-lime-400 bg-white/5"
                    : "text-[#F5F5F5]/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="h-6 w-[1px] bg-white/10 mx-3"></div>

            {/* Academic Expert Panel Button */}
            <button
              id="nav-expert-panel"
              onClick={() => {
                setShowExpertPanel(!showExpertPanel);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-none font-sans text-xs font-bold uppercase tracking-widest border transition-all ${
                showExpertPanel
                  ? "bg-lime-400 text-black border-lime-400"
                  : "bg-white/5 text-[#F5F5F5]/80 border-white/10 hover:border-lime-400/50 hover:bg-white/10"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Guía de Copy & UX</span>
            </button>

            {/* AI Generator CTA */}
            <button
              id="nav-cta-brief"
              onClick={onOpenBrief}
              className="ml-3 flex items-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-none transition-colors active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-black" />
              <span>Crear Brief con IA</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Guide Button for Mobile */}
            <button
              onClick={() => {
                setShowExpertPanel(!showExpertPanel);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`p-2 rounded-none border transition-all ${
                showExpertPanel
                  ? "bg-lime-400 text-black border-lime-400"
                  : "bg-white/5 text-lime-400 border-white/10"
              }`}
              title="Guía Académica"
            >
              <BookOpen className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#F5F5F5]/60 hover:text-white p-2 rounded-none bg-white/5 border border-white/10"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-white/10 py-4 px-4 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setShowExpertPanel(false);
                setIsOpen(false);
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block w-full text-left px-4 py-2.5 rounded-none font-sans text-sm font-bold uppercase tracking-widest ${
                activeTab === item.id && !showExpertPanel
                  ? "text-lime-400 bg-white/5"
                  : "text-[#F5F5F5]/60 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="h-[1px] bg-white/10 my-2"></div>

          <button
            onClick={() => {
              setShowExpertPanel(!showExpertPanel);
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex items-center gap-2 w-full text-left px-4 py-2.5 rounded-none font-sans text-sm font-bold uppercase tracking-widest border ${
              showExpertPanel
                ? "bg-lime-400 text-black border-lime-400"
                : "bg-white/5 text-lime-400 border-white/10"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Guía de Copywriting y UX</span>
          </button>

          <button
            onClick={() => {
              setIsOpen(false);
              onOpenBrief();
            }}
            className="flex items-center justify-center gap-2 w-full bg-lime-400 hover:bg-white text-black font-sans font-bold uppercase tracking-widest py-3 rounded-none text-xs"
          >
            <Sparkles className="w-4 h-4 fill-black" />
            <span>Crear Brief con IA Gratis</span>
          </button>
        </div>
      )}
    </nav>
  );
}
