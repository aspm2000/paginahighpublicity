import React, { useState } from "react";
import { BookOpen, Layers, Type, CreditCard, Sparkles, MapPin, CheckCircle2, ChevronRight, Laptop, Network } from "lucide-react";

export default function ExpertPanel() {
  const [activeSubTab, setActiveSubTab] = useState<"sitemap" | "landing" | "copywriting" | "uxui" | "conversion">("sitemap");

  return (
    <div className="bg-black border border-white/10 rounded-none p-6 sm:p-8 space-y-8 max-w-7xl mx-auto my-8 relative overflow-hidden" id="expert-panel">
      {/* Absolute glow decorative background */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-lime-400/5 rounded-none blur-3xl pointer-events-none"></div>

      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-white/10 pb-6 gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-lime-400/10 border border-lime-400/20 rounded-none text-lime-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-lime-400 fill-lime-400" />
            <span>Entregable Académico y Metodología Comercial</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold uppercase text-white tracking-tight">
            Arquitectura de Marca, Copy & UX/UI: <span className="text-lime-400">High Publicity</span>
          </h2>
          <p className="text-xs text-white/60 font-sans leading-relaxed">
            Consulte a continuación el análisis de sitemap, copywriting persuasivo, elecciones de diseño de interfaz (UI), experiencia del usuario (UX) y embudo de conversión para Cusco.
          </p>
        </div>

        {/* Small badge */}
        <div className="flex-shrink-0 bg-[#0A0A0A] px-4 py-2 rounded-none border border-white/10 flex items-center gap-2">
          <Laptop className="w-5 h-5 text-lime-400" />
          <div className="text-left font-mono">
            <p className="text-[10px] text-white/40 font-bold uppercase">Ubicación Estratégica</p>
            <p className="text-xs text-white font-extrabold">Cusco — Av. Bolognesi 111</p>
          </div>
        </div>
      </div>

      {/* Internal Navigation Tabs for deliverables */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveSubTab("sitemap")}
          className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all border flex items-center gap-2 cursor-pointer ${
            activeSubTab === "sitemap"
              ? "bg-lime-400 text-black border-lime-400"
              : "bg-black border-white/10 text-white/60 hover:text-white"
          }`}
        >
          <span>Sitemap (Mapa del Sitio)</span>
        </button>

        <button
          onClick={() => setActiveSubTab("landing")}
          className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all border flex items-center gap-2 cursor-pointer ${
            activeSubTab === "landing"
              ? "bg-lime-400 text-black border-lime-400"
              : "bg-black border-white/10 text-white/60 hover:text-white"
          }`}
        >
          <span>Estructura de la Home</span>
        </button>

        <button
          onClick={() => setActiveSubTab("copywriting")}
          className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all border flex items-center gap-2 cursor-pointer ${
            activeSubTab === "copywriting"
              ? "bg-lime-400 text-black border-lime-400"
              : "bg-black border-white/10 text-white/60 hover:text-white"
          }`}
        >
          <span>Copywriting Persuasivo</span>
        </button>

        <button
          onClick={() => setActiveSubTab("uxui")}
          className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all border flex items-center gap-2 cursor-pointer ${
            activeSubTab === "uxui"
              ? "bg-lime-400 text-black border-lime-400"
              : "bg-black border-white/10 text-white/60 hover:text-white"
          }`}
        >
          <span>Recomendaciones UX/UI</span>
        </button>

        <button
          onClick={() => setActiveSubTab("conversion")}
          className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all border flex items-center gap-2 cursor-pointer ${
            activeSubTab === "conversion"
              ? "bg-lime-400 text-black border-lime-400"
              : "bg-black border-white/10 text-white/60 hover:text-white"
          }`}
        >
          <span>Flujo Yape/Transferencia</span>
        </button>
      </div>

      {/* Content Render based on academic deliverable */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-none p-6 sm:p-8 space-y-6">
        
        {/* TAB 1: SITEMAP MAPA DEL SITIO */}
        {activeSubTab === "sitemap" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-white font-sans font-bold uppercase text-lg">Sitemap Arquitectónico: High Publicity</h3>
              <p className="text-white/60 text-xs font-sans leading-relaxed">
                Este sitemap está planificado bajo la filosofía de <strong className="text-lime-400">"Conversión Progresiva"</strong>. El usuario puede consumir toda la información clave en un solo scroll en la Home (Landing Page), o profundizar a través de secciones especializadas e interactivas que aceleran la toma de decisión.
              </p>
            </div>

            {/* Sitemap Visual Tree */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-4">
              {/* Node 1: Home */}
              <div className="bg-[#0A0A0A] border border-lime-400/30 p-4 rounded-none space-y-2 text-center">
                <span className="bg-lime-400/20 text-lime-400 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold uppercase tracking-widest">Nodo Principal</span>
                <p className="text-white font-sans font-bold uppercase text-sm">1. INICIO (Home)</p>
                <p className="text-white/40 text-[10px] leading-relaxed">Embudo de conversión central, bento-grid de beneficios, y videos demostrativos.</p>
              </div>

              {/* Node 2: Servicios */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-2 text-center">
                <span className="bg-white/10 text-white/60 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold uppercase tracking-widest">Profundización</span>
                <p className="text-white font-sans font-bold uppercase text-sm">2. SERVICIOS (Planes)</p>
                <p className="text-white/40 text-[10px] leading-relaxed">Tabla comparativa de los 3 paquetes (Esencial, Crecimiento, Premium) y calculadora interactiva.</p>
              </div>

              {/* Node 3: Portafolio */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-2 text-center">
                <span className="bg-white/10 text-white/60 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold uppercase tracking-widest">Prueba Social</span>
                <p className="text-white font-sans font-bold uppercase text-sm">3. PORTAFOLIO</p>
                <p className="text-white/40 text-[10px] leading-relaxed">Filtros dinámicos de campañas, reels producidos y estadísticas de ROI validadas.</p>
              </div>

              {/* Node 4: IA Brief */}
              <div className="bg-[#0A0A0A] border border-lime-400/30 p-4 rounded-none space-y-2 text-center">
                <span className="bg-lime-400/20 text-lime-400 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold uppercase tracking-widest">Hook de Atracción</span>
                <p className="text-white font-sans font-bold uppercase text-sm">4. IA BRIEF GENERATOR</p>
                <p className="text-white/40 text-[10px] leading-relaxed">Herramienta interactiva de captación de leads que devuelve un plan de contenidos gratis.</p>
              </div>

              {/* Node 5: Contacto */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-2 text-center">
                <span className="bg-white/10 text-white/60 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold uppercase tracking-widest">Conversión</span>
                <p className="text-white font-sans font-bold uppercase text-sm">5. CHECKOUT / CONTACTO</p>
                <p className="text-white/40 text-[10px] leading-relaxed">Flujo seguro de Yape/Transferencia interconectado a WhatsApp en Cusco.</p>
              </div>
            </div>

            <div className="bg-black p-4 rounded-none border border-white/10 space-y-2.5">
              <p className="text-white font-bold text-xs uppercase tracking-wider font-mono">Objetivo Estratégico del Sitemap:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-white/60">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Fricción Cero:</strong> Toda la información comercial se consolida en la Home para navegación ágil móvil.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Gamificación Creativa:</strong> El sitemap prioriza herramientas útiles antes de vender directamente.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Anclaje Local:</strong> La sección de contacto recalca la oficina física en Av. Bolognesi Cusco.</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: ESTRUCTURA DE LA HOME */}
        {activeSubTab === "landing" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-white font-sans font-bold uppercase text-lg">Estructura Estratégica de la Landing Page Principal</h3>
              <p className="text-white/60 text-xs font-sans">
                La arquitectura de nuestra página web de inicio ha sido estructurada de acuerdo al modelo psicológico de ventas <strong className="text-lime-400 uppercase font-mono tracking-wider">AIDA (Atención, Interés, Deseo, Acción)</strong>.
              </p>
            </div>

            <div className="space-y-4">
              {/* Section 1 */}
              <div className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-white/10 rounded-none">
                <div className="bg-lime-400 text-black font-mono font-black text-xs p-2 rounded-none flex-shrink-0 w-10 text-center">01</div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest font-mono text-lime-400">Sección 1: Hero Principal (Atención)</p>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">
                    <strong>Componentes:</strong> H1 ultra-persuasivo con anclaje geográfico local (Cusco), subtítulo de transformación, botones de llamada a la acción y un carrusel dinámico de videos e imágenes de producciones audiovisuales de alta factura.
                  </p>
                </div>
              </div>

              {/* Section 2 */}
              <div className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-white/10 rounded-none">
                <div className="bg-lime-400/20 text-lime-400 font-mono font-black text-xs p-2 rounded-none flex-shrink-0 w-10 text-center">02</div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest font-mono text-lime-400">Sección 2: Bento Grid de Beneficios (Interés)</p>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">
                    <strong>Componentes:</strong> Demostración de por qué delegar las redes sociales a High Publicity genera valor. Rompe la objeción típica de "ya tengo un sobrino que me hace las imágenes", demostrando el ROI de videos dinámicos grabados con equipos de gama alta.
                  </p>
                </div>
              </div>

              {/* Section 3 */}
              <div className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-white/10 rounded-none">
                <div className="bg-lime-400 text-black font-mono font-black text-xs p-2 rounded-none flex-shrink-0 w-10 text-center">03</div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest font-mono text-lime-400">Sección 3: Tabla de Precios y Calculadora (Deseo)</p>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">
                    <strong>Componentes:</strong> Tarjetas detalladas de los 3 paquetes sin sorpresas de costos. Incluye un widget interactivo donde el usuario calcula el volumen mensual de posts/videos para sugerirle el plan perfecto al instante.
                  </p>
                </div>
              </div>

              {/* Section 4 */}
              <div className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-white/10 rounded-none">
                <div className="bg-lime-400/20 text-lime-400 font-mono font-black text-xs p-2 rounded-none flex-shrink-0 w-10 text-center">04</div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-widest font-mono text-lime-400">Sección 4: Casos de Éxito / Testimonios (Convicción)</p>
                  <p className="text-white/60 text-xs leading-relaxed mt-1">
                    <strong>Componentes:</strong> Galería interactiva filtrable por servicios (Audiovisual, Identidad, Ads) con estadísticas validadas de negocios locales en Cusco, más un carrusel de dueños de pymes reales recomendando la agencia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COPYWRITING PERSUASIVO */}
        {activeSubTab === "copywriting" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-white font-sans font-bold uppercase text-lg">Copywriting Persuasivo y Fórmulas de Marketing</h3>
              <p className="text-white/60 text-xs font-sans">
                El copywriting de High Publicity se aleja del discurso aburrido de "somos una agencia con 10 años de experiencia" para enfocarse enteramente en el <strong className="text-lime-400">dolor del cliente</strong> y la <strong className="text-lime-400">transformación comercial</strong>.
              </p>
            </div>

            {/* Matrix of Copywriting */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-black p-4 rounded-none border border-white/10 space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest">Titular Principal (H1)</h4>
                <div className="p-3 bg-[#0A0A0A] rounded-none border border-white/5 font-sans text-xs italic text-white/95">
                  "Hacemos que Cusco hable de tu negocio."
                </div>
                <p className="text-[11px] text-white/40 leading-relaxed font-sans">
                  <strong>Análisis Persuasivo:</strong> Utiliza el anclaje geográfico de orgullo ("Cusco") e introduce el mayor deseo del emprendedor: notoriedad masiva ("hable de tu negocio"). Es una promesa audaz, corta y memorable.
                </p>
              </div>

              <div className="bg-black p-4 rounded-none border border-white/10 space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest">Subtitular Secundario (H2)</h4>
                <div className="p-3 bg-[#0A0A0A] rounded-none border border-white/5 font-sans text-xs italic text-white/95">
                  "De una marca invisible a una presencia digital magnética. Creamos contenido audiovisual vibrante, gestionamos tus redes y escalamos tus ventas."
                </div>
                <p className="text-[11px] text-white/40 leading-relaxed font-sans">
                  <strong>Análisis Persuasivo:</strong> Fórmula "Antes vs. Después" (Invisible vs. Magnético). Nombra explícitamente los pilares de la agencia y los asocia con el resultado de negocio que le importa al dueño: escalar ventas.
                </p>
              </div>
            </div>

            {/* Copy of the 3 Packages */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <p className="text-white font-bold text-xs font-mono uppercase tracking-widest text-center">Estrategia de Copy para los 3 Paquetes</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-black border border-white/10 p-4 rounded-none text-xs space-y-2">
                  <p className="text-lime-400 font-bold uppercase tracking-wider font-mono">Paquete Esencial: "Bases Sólidas"</p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    <strong>Enfoque:</strong> "Lanzamiento". El copy se orienta a profesionalizar la marca antes de que empiece a perder clientes por verse amateur. Se destaca la entrega rápida de manual de identidad.
                  </p>
                </div>

                <div className="bg-black border border-white/10 p-4 rounded-none text-xs space-y-2">
                  <p className="text-lime-400 font-bold uppercase tracking-wider font-mono">Paquete Crecimiento: "Acelerador"</p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    <strong>Enfoque:</strong> "Tracción". Copy enfocado en ROI. El manual del paquete destaca la inclusión de 1 campaña de pauta publicitaria. El mensaje clave: "No te conformes con likes, impulsa conversiones reales".
                  </p>
                </div>

                <div className="bg-black border border-white/10 p-4 rounded-none text-xs space-y-2">
                  <p className="text-lime-400 font-bold uppercase tracking-wider font-mono">Paquete Premium: "Escala Total"</p>
                  <p className="text-white/60 text-[11px] leading-relaxed">
                    <strong>Enfoque:</strong> "Delegación Absoluta". Copy dirigido al dolor de la falta de tiempo del dueño ("delega el 100% en un Community Manager dedicado"). Enfocado en videos de alta gama filmados in-situ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RECOMENDACIONES UX/UI */}
        {activeSubTab === "uxui" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-white font-sans font-bold uppercase text-lg">Guía de Diseño de Interfaz (UI) y Experiencia (UX)</h3>
              <p className="text-white/60 text-xs font-sans">
                El diseño para una agencia de marketing moderno debe respirar tecnología, creatividad y alta factura de producción.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* Paleta */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest flex items-center gap-1.5">
                  Paleta de Colores
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-none bg-[#0A0A0A] border border-white/10 flex-shrink-0"></span>
                    <span className="font-mono text-white/80">#0A0A0A (Obsidiana Profunda)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-none bg-lime-400 flex-shrink-0"></span>
                    <span className="font-mono text-white/80">#A3E635 (Lime-400 Voltaje)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-none bg-white border border-white/20 flex-shrink-0"></span>
                    <span className="font-mono text-white/80">#FFFFFF (Luz Pura)</span>
                  </div>
                </div>
                <p className="text-[10px] text-white/40 font-sans leading-relaxed">
                  <strong>Psicología:</strong> El negro profundo da un marco de cine o galería de arte. El lime-400 evoca interactividad y transmite valor vanguardista, rebeldía creativa y audacia.
                </p>
              </div>

              {/* Tipografía */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest flex items-center gap-1.5">
                  Estilo de Tipografía
                </h4>
                <div className="space-y-1.5">
                  <p className="text-white font-sans font-bold uppercase text-base tracking-wider">Outfit / Space Grotesk</p>
                  <p className="text-white/60 text-xs font-sans">Para titulares principales (H1, H2) con tracking estrecho (-0.05em) que impacta de golpe.</p>
                  <p className="text-lime-400 font-mono text-xs pt-1">JetBrains Mono / Inter</p>
                  <p className="text-white/40 text-[10px] font-sans">Para datos, números de operación, tags de video y texto corrido de alta lectura.</p>
                </div>
              </div>

              {/* Audiovisual integration */}
              <div className="bg-black border border-white/10 p-4 rounded-none space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest flex items-center gap-1.5">
                  Integración de Contenido
                </h4>
                <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                  Para lucir sumamente tecnológica, la web debe integrar <strong className="text-lime-400">Mockups de Pantallas de Celular</strong> con videos verticales reales (Reels) que se reproducen en bucle rápido sin sonido (muted autoplay) al hacer hover. Esto demuestra el nivel de edición que el cliente adquirirá sin ralentizar la carga de la página.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: FLUJO DE CONVERSIÓN */}
        {activeSubTab === "conversion" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-white font-sans font-bold uppercase text-lg">Optimización del Flujo de Conversión en Cusco</h3>
              <p className="text-white/60 text-xs font-sans leading-relaxed">
                Intentar vender servicios mensuales B2B de S/. 500+ mediante una pasarela automatizada de tarjetas de crédito tradicional (Stripe o Niubiz) suele tener un <strong className="text-lime-400">70% de abandono en el checkout</strong> en Perú debido a la desconfianza y la falta de liquidez en tarjetas corporativas de pymes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-lime-400 uppercase tracking-widest flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  ¿Por qué Yape y Transferencia Directa?
                </h4>
                <ul className="space-y-2 text-xs text-white/60 font-sans">
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-4 h-4 text-lime-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Uso Diario Absoluto:</strong> Siete de cada diez transacciones de pymes en Cusco se realizan por banca celular o Yape.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-4 h-4 text-lime-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Fricción Cero de Tarjeta:</strong> No requiere ingresar números de tarjeta de 16 dígitos, reduciendo el robo de identidad percibido.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <ChevronRight className="w-4 h-4 text-lime-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Anclaje Humano:</strong> El flujo termina conectando al cliente con un humano vía WhatsApp para definir la línea creativa de inmediato.</span>
                  </li>
                </ul>
              </div>

              {/* Conversion flow step diagram */}
              <div className="bg-black p-4 rounded-none border border-white/10 space-y-3 font-mono text-[11px]">
                <p className="text-lime-400 font-bold uppercase tracking-widest text-[10px]">Diagrama de Embudo Digital:</p>
                <div className="space-y-2 text-white/60">
                  <div className="p-2 bg-[#0A0A0A] rounded-none border border-white/5">
                    <strong className="text-white">1. Clic en "Contratar"</strong> → Se abre modal inteligente pre-llenado con datos del negocio.
                  </div>
                  <div className="p-2 bg-[#0A0A0A] rounded-none border border-white/5">
                    <strong className="text-white">2. Visualización de Datos de Pago</strong> → QR dinámico de Yape o cuentas CCI de BCP.
                  </div>
                  <div className="p-2 bg-[#0A0A0A] rounded-none border border-white/5">
                    <strong className="text-white">3. Validación o Captura</strong> → Carga de voucher o inserción de código de operación.
                  </div>
                  <div className="p-2 bg-[#0A0A0A] rounded-none border border-white/5">
                    <strong className="text-white">4. Redirección WhatsApp</strong> → Prefill text automático que valida el pedido con alta conversión.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
