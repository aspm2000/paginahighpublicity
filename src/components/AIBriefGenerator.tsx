import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, BadgePercent, ArrowRight, Loader2, Send, Lightbulb, MessageSquare, CheckCircle } from "lucide-react";
import { BriefInput, BriefResult, Package } from "../types";
import { PACKAGES } from "./Services";

interface AIBriefGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPackageById: (pkgId: string) => void;
}

const LOADING_STEPS = [
  "Analizando tendencias de consumo digital en Cusco...",
  "Definiendo arquetipo de marca y tono persuasivo...",
  "Generando eslogan magnético para tus campañas...",
  "Estructurando plan de contenido de 3 días con hooks virales...",
  "Seleccionando el plan de la agencia ideal para tu meta..."
];

export default function AIBriefGenerator({ isOpen, onClose, onSelectPackageById }: AIBriefGeneratorProps) {
  const [form, setForm] = useState<BriefInput>({
    businessName: "",
    category: "",
    targetAudience: "",
    goals: "",
    brandTone: "Dinámico y Audaz"
  });

  const [loading, setLoading] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [result, setResult] = useState<BriefResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Rotate loading steps
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 3000);
    } else {
      setLoadingStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.businessName || !form.category || !form.targetAudience) {
      setError("Por favor completa los campos principales (Nombre, Rubro y Público).");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Ocurrió un error inesperado al llamar a la IA.");
      }

      setResult(data.result);
    } catch (err: any) {
      setError(err.message || "Fallo en la conexión del servidor.");
    } finally {
      setLoading(false);
    }
  };

  const getMatchedPackageId = (recName: string) => {
    const lower = recName.toLowerCase();
    if (lower.includes("esencial") || lower.includes("1")) return "essential";
    if (lower.includes("crecimiento") || lower.includes("2")) return "growth";
    return "premium"; // default
  };

  const matchedPkgId = result ? getMatchedPackageId(result.packageRecommendation) : "growth";
  const matchedPkg = PACKAGES.find(p => p.id === matchedPkgId) || PACKAGES[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
      <div className="bg-black border border-white/10 rounded-none max-w-3xl w-full p-6 sm:p-8 relative overflow-hidden my-8 max-h-[90vh] overflow-y-auto">
        {/* Glow corner background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/5 rounded-none blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex justify-between items-start pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-lime-400 rounded-none text-black">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-xl font-sans font-bold uppercase text-white leading-tight">
                Generador de Brief Inteligente con IA
              </h3>
              <p className="text-xs text-white/40 font-sans mt-0.5">
                Crea tu primera estrategia de contenidos de redes gratis con la potencia de Gemini 3.5.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-none bg-[#0a0a0a] border border-white/10 text-white/60 hover:text-white font-mono text-xs cursor-pointer transition-colors"
          >
            Cerrar (ESC)
          </button>
        </div>

        {/* Main Body */}
        {!result && !loading ? (
          /* INPUT FORM */
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-950/40 border border-red-900/60 text-red-200 text-xs rounded-none font-sans">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Business Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Nombre de tu Emprendimiento *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Cafetería Munay Cusco"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-lime-400 transition-all"
                />
              </div>

              {/* Rubro */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Rubro / Categoría *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Cafetería de Especialidad, Turismo"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-lime-400 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Target */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Público Objetivo Detallado *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Jóvenes turistas extranjeros y profesionales locales"
                  value={form.targetAudience}
                  onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-lime-400 transition-all"
                />
              </div>

              {/* Brand Tone Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Tono Comunicacional</label>
                <select
                  value={form.brandTone}
                  onChange={(e) => setForm({ ...form, brandTone: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-lime-400 transition-all cursor-pointer"
                >
                  <option value="Dinámico y Audaz">Dinámico y Audaz (Recomendado Redes)</option>
                  <option value="Sofisticado y Elegante">Sofisticado y Elegante</option>
                  <option value="Cercano e Informativo">Cercano e Informativo</option>
                  <option value="Institucional y Serio">Institucional y Serio</option>
                </select>
              </div>
            </div>

            {/* Goals */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">¿Cuál es tu principal meta digital? (Opcional)</label>
              <textarea
                rows={2}
                placeholder="Ej: Conseguir más reservas directas en la web, aumentar seguidores orgánicos en Instagram..."
                value={form.goals}
                onChange={(e) => setForm({ ...form, goals: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-none p-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-lime-400 transition-all resize-none"
              />
            </div>

            {/* Submit button */}
            <div className="pt-4">
              <button
                type="submit"
                id="btn-submit-ai-brief"
                className="w-full flex items-center justify-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-xs uppercase tracking-widest py-4 rounded-none transition-colors duration-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Generar Propuesta y Contenidos</span>
              </button>
            </div>
          </form>
        ) : loading ? (
          /* LOADING SCREEN */
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-lime-400/10 rounded-none blur-xl animate-pulse"></div>
              <Loader2 className="w-16 h-16 text-lime-400 animate-spin relative" />
            </div>
            
            <div className="space-y-2 max-w-md">
              <p className="text-white font-sans font-bold uppercase text-lg animate-pulse">
                {LOADING_STEPS[loadingStepIndex]}
              </p>
              <p className="text-xs text-white/40 font-sans">
                Nuestra IA está integrando los pilares de Cusco en tu manual creativo...
              </p>
            </div>
          </div>
        ) : (
          /* STRATEGY BRIEF OUTPUT */
          <div className="space-y-6 animate-fade-in">
            
            {/* Top Slogan Box */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-none flex items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-lime-400 text-black text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-none">
                Eslogan Sugerido por IA
              </div>
              <div className="text-lime-400 font-sans italic text-2xl font-bold flex-1">
                {result?.slogan}
              </div>
            </div>

            {/* Visual tip */}
            <div className="space-y-2 bg-black p-4 border border-white/10 rounded-none">
              <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-lime-400 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" />
                Dirección Visual e Identidad de Marca
              </h4>
              <p className="text-white/80 text-xs leading-relaxed font-sans">
                {result?.brandIdentityTip}
              </p>
            </div>

            {/* 3 Day Content plan */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-lime-400" />
                Plan de Contenidos Inicial (3 Publicaciones de Impacto)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {result?.contentPlan.map((post, idx) => (
                  <div key={idx} className="bg-black p-4 border border-white/10 rounded-none space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-white/40 font-bold uppercase">{post.day}</span>
                        <span className="bg-white/10 border border-white/10 text-lime-400 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-none">
                          {post.format}
                        </span>
                      </div>
                      <h5 className="text-white font-bold text-xs font-sans leading-tight uppercase tracking-wider">{post.topic}</h5>
                      <p className="text-white/60 text-[11px] leading-relaxed font-sans">{post.description}</p>
                    </div>

                    <div className="bg-[#0A0A0A] p-2.5 rounded-none border border-white/5">
                      <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Gancho (Copy Hook):</p>
                      <p className="text-white/80 text-[10px] font-sans leading-tight mt-1">"{post.hook}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendation & Call to Action box */}
            <div className="bg-[#0A0A0A] p-6 border border-lime-400/30 rounded-none space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-lime-400 uppercase tracking-widest font-bold">Estrategia Recomendada</span>
                  <h4 className="text-white font-sans font-bold uppercase text-lg">
                    {result?.packageRecommendation}
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed max-w-md font-sans">
                    {result?.whyThisPackage}
                  </p>
                </div>

                <div className="text-right sm:text-right text-left">
                  <p className="text-white/40 text-xs">Precio de Suscripción</p>
                  <p className="text-2xl font-sans font-bold text-lime-400">{matchedPkg.price}</p>
                  <p className="text-[10px] text-white/30">Manejo Integral S/ contratos</p>
                </div>
              </div>

              {/* Conversion CTA */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <button
                  id="ai-brief-confirm-checkout"
                  onClick={() => {
                    onSelectPackageById(matchedPkgId);
                    onClose();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-xs uppercase tracking-widest py-4 rounded-none transition-colors duration-200 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Contratar Plan con Yape / Transferencia</span>
                </button>

                <button
                  onClick={() => setResult(null)}
                  className="bg-black hover:text-lime-400 text-white/60 border border-white/10 text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-none transition-colors cursor-pointer"
                >
                  Generar Otro Brief
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
