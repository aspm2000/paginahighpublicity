import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import AIBriefGenerator from "./components/AIBriefGenerator";
import CheckoutModal from "./components/CheckoutModal";
import ExpertPanel from "./components/ExpertPanel";
import { Package } from "./types";
import { Sparkles, MapPin, Instagram, Facebook, Phone, Clock, Mail, BookOpen } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [showExpertPanel, setShowExpertPanel] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [checkoutPkg, setCheckoutPkg] = useState<Package | null>(null);

  // Smooth scroll spy / observer to highlight the current active navigation tab
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "servicios", "portafolio", "contacto"];
      const scrollPos = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectPackage = (pkg: Package) => {
    setCheckoutPkg(pkg);
  };

  const handleSelectPackageById = (pkgId: string) => {
    import("./components/Services").then((module) => {
      const found = module.PACKAGES.find((p) => p.id === pkgId);
      if (found) {
        setCheckoutPkg(found);
      }
    });
  };

  const handleScrollToPackages = () => {
    const el = document.getElementById("servicios");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#0A0A0A] text-[#F5F5F5] min-h-screen flex flex-col font-sans antialiased selection:bg-lime-400 selection:text-black">
      
      {/* Sticky Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showExpertPanel={showExpertPanel}
        setShowExpertPanel={setShowExpertPanel}
        onOpenBrief={() => setBriefOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* If the Expert Panel is toggled, showcase it with high priority at the top */}
        {showExpertPanel ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex justify-between items-center bg-black border border-white/10 p-4 rounded-none mb-8">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-lime-400" />
                <span className="text-white font-sans font-bold text-sm uppercase tracking-wider">Visualizando Guía Académica y Textos Comerciales</span>
              </div>
              <button
                onClick={() => setShowExpertPanel(false)}
                className="px-4 py-2 bg-lime-400 hover:bg-white text-black text-xs font-bold uppercase tracking-widest rounded-none transition-colors duration-200 cursor-pointer"
              >
                Cerrar Guía y Volver a la Web
              </button>
            </div>
            
            <ExpertPanel />
          </div>
        ) : null}

        {/* Home View Sections */}
        <div className={showExpertPanel ? "opacity-50 pointer-events-none transition-opacity" : ""}>
          
          {/* 1. HERO SECTION */}
          <Hero
            onOpenBrief={() => setBriefOpen(true)}
            onScrollToPackages={handleScrollToPackages}
          />

          {/* Elegant Section Break with a local Cusco touch */}
          <div className="bg-black border-y border-white/10 py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
              <div className="flex items-center gap-2 text-white/60 text-sm font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse"></span>
                <span>Visítanos en nuestra oficina en Cusco:</span>
                <span className="text-white select-all underline">Av. Bolognesi 111</span>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-white/30 text-xs font-mono">
                <span>⚡ IDENTIDAD</span>
                <span>🎬 REELS DIGITALES</span>
                <span>📊 META ADS</span>
                <span>📈 SEO IMPERIAL</span>
              </div>
            </div>
          </div>

          {/* 2. SERVICES & CALCULATOR */}
          <Services onSelectPackage={handleSelectPackage} />

          {/* 3. PORTFOLIO CASES */}
          <Portfolio />

          {/* 4. CLIENT TESTIMONIALS */}
          <Testimonials />

          {/* 5. CONTACT / CALL TO ACTION FOOTER BANNER */}
          <div className="bg-black border-t border-white/10 py-20" id="contacto">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <span className="text-xs uppercase tracking-widest font-mono font-extrabold text-lime-400 bg-lime-400/10 px-3.5 py-1.5 rounded-none border border-lime-400/20">
                Impulsa tu Marca Hoy
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-bold text-white uppercase tracking-tight leading-tight max-w-3xl mx-auto">
                ¿Listo para que tu marca destaque en todo <span className="text-lime-400 italic">Cusco</span>?
              </h2>
              <p className="text-white/60 text-base max-w-xl mx-auto leading-relaxed font-sans">
                No dejes que tu competencia se quede con todo el alcance orgánico. Obtén un plan de marketing estratégico diseñado para tus necesidades.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button
                  id="footer-cta-brief"
                  onClick={() => setBriefOpen(true)}
                  className="flex items-center justify-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-none transition-colors duration-200"
                >
                  <Sparkles className="w-4 h-4 fill-black" />
                  <span>Construir Brief con IA</span>
                </button>

                <button
                  id="footer-cta-contact"
                  onClick={handleScrollToPackages}
                  className="bg-transparent hover:bg-white/5 text-white font-sans font-bold text-sm border border-white/20 rounded-none px-8 py-4 transition-colors duration-200"
                >
                  Ver Tarifas de Servicios
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Persistent Footer */}
      <footer className="bg-black border-t border-white/10 py-12 text-white/50 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="font-sans font-black text-white text-base tracking-tighter">
              HIGH PUBLICITY
            </div>
            <p className="leading-relaxed font-sans pr-4">
              Impulsando emprendedores y pymes de Cusco y todo el sur peruano a través de estrategias integrales de marketing digital, identidad corporativa y producciones audiovisuales dinámicas de alta gama.
            </p>
          </div>

          {/* Col 2: Contact Details */}
          <div className="space-y-4">
            <p className="text-white font-bold font-mono uppercase tracking-widest text-[10px]">Contacto Cusco</p>
            <ul className="space-y-2 font-sans">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <span>Av. Bolognesi 111, Cusco, Perú (Al lado de la oficina de turismo)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-lime-400 shrink-0" />
                <span>+51 984 123 456 / +51 984 765 432</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-lime-400 shrink-0" />
                <span>hola@highpublicity.com</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Operations */}
          <div className="space-y-4">
            <p className="text-white font-bold font-mono uppercase tracking-widest text-[10px]">Horario de Atención</p>
            <ul className="space-y-2 font-sans">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <span>Lunes a Viernes: 9:00 AM — 6:00 PM</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <span>Sábados: 9:00 AM — 1:00 PM</span>
              </li>
              <li className="bg-[#0A0A0A] border border-white/10 p-2.5 rounded-none text-[10px] text-white/40 font-mono mt-1">
                📍 Visitas presenciales para filmación y briefings corporativos previa coordinación por WhatsApp.
              </li>
            </ul>
          </div>

          {/* Col 4: Badges */}
          <div className="space-y-4">
            <p className="text-white font-bold font-mono uppercase tracking-widest text-[10px]">Garantía de Agencia</p>
            <p className="leading-relaxed">
              Trabajo garantizado bajo contrato de servicios digitales. Autorizados para cobros vía Yape y transferencias seguras BCP, BBVA e Interbank.
            </p>
            <div className="flex gap-2">
              <span className="bg-black text-lime-400 px-2 py-1 rounded-none font-mono text-[9px] font-bold border border-white/10 tracking-wider">YAPE ACEPTO</span>
              <span className="bg-black text-lime-400 px-2 py-1 rounded-none font-mono text-[9px] font-bold border border-white/10 tracking-wider">BCP SOLES</span>
              <span className="bg-black text-lime-400 px-2 py-1 rounded-none font-mono text-[9px] font-bold border border-white/10 tracking-wider">RUC VALIDADO</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} High Publicity S.A.C. Todos los derechos reservados. Cusco, Perú.</p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-lime-400 transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-lime-400 transition-colors" title="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* AI Brief Generator Modal */}
      <AIBriefGenerator
        isOpen={briefOpen}
        onClose={() => setBriefOpen(false)}
        onSelectPackageById={handleSelectPackageById}
      />

      {/* Interactive Checkout Modal (Yape / Transfer) */}
      <CheckoutModal
        pkg={checkoutPkg}
        isOpen={checkoutPkg !== null}
        onClose={() => setCheckoutPkg(null)}
      />

    </div>
  );
}
