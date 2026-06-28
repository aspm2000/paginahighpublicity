import React, { useState } from "react";
import { Check, CreditCard, QrCode, PhoneCall, CheckCircle, ArrowRight, ArrowLeft, Upload, Loader2, Sparkles } from "lucide-react";
import { Package } from "../types";

interface CheckoutModalProps {
  pkg: Package | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ pkg, isOpen, onClose }: CheckoutModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    whatsapp: "",
    city: "Cusco",
    notes: ""
  });
  const [paymentMethod, setPaymentMethod] = useState<"yape" | "transferencia">("yape");
  const [opNumber, setOpNumber] = useState("");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !pkg) return null;

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.businessName || !formData.contactName || !formData.whatsapp) {
        alert("Por favor completa los campos obligatorios.");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
  };

  // Simulate file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      setTimeout(() => {
        setUploadedFile(e.target.files![0].name);
        setUploading(false);
      }, 1200);
    }
  };

  const handleFinishCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  // Generate pre-filled WhatsApp link
  const getWhatsAppLink = () => {
    const text = `¡Hola High Publicity Cusco! Deseo contratar el *${pkg.name}* (Precio: ${pkg.price}/mes) para mi negocio *${formData.businessName}*. 

*Datos del Contratante:*
- Nombre: ${formData.contactName}
- WhatsApp: ${formData.whatsapp}
- Ciudad: ${formData.city}
${formData.notes ? `- Notas: ${formData.notes}` : ""}

*Detalles del Pago:*
- Método seleccionado: ${paymentMethod === "yape" ? "Yape" : "Transferencia Bancaria"}
${opNumber ? `- Código de Operación: ${opNumber}` : ""}
${uploadedFile ? `- Archivo adjunto: ${uploadedFile}` : ""}

Por favor confírmenme los siguientes pasos para iniciar con el manual de marca y plan de contenidos.`;

    return `https://wa.me/51984123456?text=${encodeURIComponent(text)}`;
  };

  const trackingCode = `HP-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
      <div className="bg-black border border-white/10 rounded-none max-w-xl w-full p-6 sm:p-8 relative overflow-hidden my-8">
        
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-lime-400/5 rounded-none blur-2xl pointer-events-none"></div>

        {/* Header (Hide if Success) */}
        {!isSuccess && (
          <div className="border-b border-white/10 pb-4 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-lime-400 uppercase tracking-widest font-bold">Contratación Segura</span>
                <h3 className="text-lg font-sans font-bold uppercase text-white mt-0.5">
                  Adquirir {pkg.name}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white font-mono text-xs px-3 py-1.5 bg-[#0A0A0A] border border-white/10 rounded-none transition-colors cursor-pointer"
              >
                Cerrar (ESC)
              </button>
            </div>

            {/* Stepper progress */}
            <div className="flex items-center gap-3 mt-4">
              <div className={`flex-1 h-1 rounded-none transition-all duration-300 ${step >= 1 ? "bg-lime-400" : "bg-white/10"}`}></div>
              <div className={`flex-1 h-1 rounded-none transition-all duration-300 ${step >= 2 ? "bg-lime-400" : "bg-white/10"}`}></div>
              <div className={`flex-1 h-1 rounded-none transition-all duration-300 ${step >= 3 ? "bg-lime-400" : "bg-white/10"}`}></div>
            </div>
          </div>
        )}

        {/* SUCCESS STATE */}
        {isSuccess ? (
          <div className="text-center py-8 space-y-6">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-lime-400/15 rounded-none blur-xl animate-pulse"></div>
              <div className="w-16 h-16 bg-lime-400 rounded-none flex items-center justify-center text-black relative mx-auto shadow-lg">
                <CheckCircle className="w-9 h-9 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-sans font-bold uppercase text-white">¡Pedido Registrado con Éxito!</h3>
              <p className="text-white/60 text-sm max-w-md mx-auto">
                Hemos recibido la información de tu negocio *{formData.businessName}*. Un asesor especializado de High Publicity se comunicará contigo en menos de 2 horas.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-none p-4 max-w-sm mx-auto text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/40">Código de Seguimiento:</span>
                <span className="text-white font-bold">{trackingCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Plan Contratado:</span>
                <span className="text-lime-400 font-bold">{pkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Monto Mensual:</span>
                <span className="text-white font-bold">{pkg.price}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 text-[10px]">
                <span className="text-white/40">Método de Pago:</span>
                <span className="text-white/80 uppercase font-bold">{paymentMethod === "yape" ? "Yape" : "Transferencia"}</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="space-y-3 pt-4">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-lime-400 hover:bg-white text-black font-sans font-bold text-sm uppercase tracking-widest py-4 rounded-none transition-colors duration-200"
              >
                <PhoneCall className="w-4 h-4 fill-black" />
                <span>Enviar Comprobante por WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  setIsSuccess(false);
                  setStep(1);
                  setFormData({ businessName: "", contactName: "", whatsapp: "", city: "Cusco", notes: "" });
                  setOpNumber("");
                  setUploadedFile(null);
                }}
                className="w-full bg-black text-white/60 hover:text-white border border-white/10 text-xs font-bold uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer"
              >
                Volver a la Web
              </button>
            </div>
          </div>
        ) : (
          /* STEP 1: BUSINESS & CLIENT DATA */
          step === 1 ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-white font-sans font-bold text-sm uppercase tracking-wider">Paso 1: Cuéntanos de tu Emprendimiento</p>
                <p className="text-white/40 text-xs">
                  Necesitamos estos datos para poder comunicarnos contigo y configurar el brief inicial.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Nombre de la Empresa / Negocio *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Joyería Oro de los Andes"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-lime-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Nombre del Dueño / Contacto *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Juan Pérez"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-lime-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Número de WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: 984 123 456"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Indicaciones Especiales o Requerimiento</label>
                  <textarea
                    rows={2}
                    placeholder="Ej: Deseo coordinar visitas semanales en nuestra tienda de Cusco para grabar reels..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-none p-3 text-xs text-white focus:outline-none focus:border-lime-400 resize-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  id="checkout-next-1"
                  onClick={handleNextStep}
                  className="flex items-center gap-1.5 bg-lime-400 text-black hover:bg-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-none transition-colors duration-200 cursor-pointer"
                >
                  <span>Continuar al Pago</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : /* STEP 2: SELECT PAYMENT METHOD & ACCOUNT INFO */
          step === 2 ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-white font-sans font-bold text-sm uppercase tracking-wider">Paso 2: Realiza tu Pago</p>
                <p className="text-white/40 text-xs">
                  Aceptamos Yape de inmediato o Transferencias Bancarias de Cusco y todo el Perú.
                </p>
              </div>

              {/* Selector Tabs */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setPaymentMethod("yape")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-none border font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer ${
                    paymentMethod === "yape"
                      ? "bg-lime-400/10 text-lime-400 border-lime-400"
                      : "bg-[#0A0A0A] text-white/40 border-white/10"
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Yape Directo</span>
                </button>

                <button
                  onClick={() => setPaymentMethod("transferencia")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-none border font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer ${
                    paymentMethod === "transferencia"
                      ? "bg-lime-400/10 text-lime-400 border-lime-400"
                      : "bg-[#0A0A0A] text-white/40 border-white/10"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Transferencia</span>
                </button>
              </div>

              {/* Box Details depending on selection */}
              {paymentMethod === "yape" ? (
                /* YAPE details */
                <div className="bg-[#0A0A0A] border border-white/10 p-4 rounded-none flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  {/* Styled QR box */}
                  <div className="bg-white p-2 rounded-none w-28 h-28 flex items-center justify-center flex-shrink-0 shadow-lg relative">
                    {/* Simulated elegant QR */}
                    <svg className="w-full h-full text-black" viewBox="0 0 100 100" fill="currentColor">
                      <rect x="0" y="0" width="30" height="30" />
                      <rect x="10" y="10" width="10" height="10" fill="white" />
                      <rect x="70" y="0" width="30" height="30" />
                      <rect x="80" y="10" width="10" height="10" fill="white" />
                      <rect x="0" y="70" width="30" height="30" />
                      <rect x="10" y="80" width="10" height="10" fill="white" />
                      <rect x="40" y="40" width="20" height="20" />
                      {/* Random dots representing QR */}
                      <rect x="40" y="10" width="10" height="10" />
                      <rect x="50" y="20" width="10" height="10" />
                      <rect x="15" y="45" width="10" height="10" />
                      <rect x="75" y="45" width="10" height="10" />
                      <rect x="80" y="80" width="20" height="20" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-lime-400 text-black text-[8px] font-black uppercase px-1 rounded-none font-sans tracking-widest">YAPE</span>
                    </div>
                  </div>

                  <div className="space-y-1 flex-1">
                    <p className="text-lime-400 text-[10px] font-mono font-bold uppercase tracking-widest">Yape a Nombre de:</p>
                    <p className="text-white font-bold text-sm uppercase">Juan Pérez Cárdenas</p>
                    <p className="text-xs text-white/40">Director Ejecutivo High Publicity Cusco</p>
                    <p className="text-lg font-mono font-black text-white mt-1 select-all">984 123 456</p>
                    <p className="text-[10px] text-white/30 leading-tight">Yapea el monto de {pkg.price} y toma una captura para validarlo.</p>
                  </div>
                </div>
              ) : (
                /* Bank details */
                <div className="bg-[#0A0A0A] border border-white/10 p-4 rounded-none space-y-2.5">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-xs font-bold text-white uppercase tracking-widest font-mono">BCP Cuenta Corriente Soles</span>
                    <span className="bg-lime-400/10 text-lime-400 text-[9px] font-mono px-2 py-0.5 rounded-none font-bold">BCP</span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-white/40">Beneficiario:</span>
                      <span className="text-white font-bold text-right">High Publicity S.A.C.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Nro Cuenta:</span>
                      <span className="text-white font-bold select-all text-right">215-98314241-0-22</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Nro CCI (Interbancario):</span>
                      <span className="text-white font-bold select-all text-right">00221519831424102220</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-white/30 pt-1">
                      <span>Agencia Cusco:</span>
                      <span>Av. Sol Nro 346, Cusco</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 flex justify-between items-center">
                <button
                  onClick={handlePrevStep}
                  className="flex items-center gap-1 text-white/40 hover:text-white font-sans text-xs font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Atrás</span>
                </button>

                <button
                  id="checkout-next-2"
                  onClick={handleNextStep}
                  className="flex items-center gap-1.5 bg-lime-400 text-black hover:bg-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer transition-colors"
                >
                  <span>Validar Comprobante</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* STEP 3: UPLOAD VOUCHER & CONFIRM */
            <form onSubmit={handleFinishCheckout} className="space-y-4">
              <div className="space-y-1">
                <p className="text-white font-sans font-bold text-sm uppercase tracking-wider">Paso 3: Sube tu Comprobante de Pago</p>
                <p className="text-white/40 text-xs">
                  Para agilizar el inicio, sube una captura del Yape/Transferencia o introduce el número de operación.
                </p>
              </div>

              {/* Upload area */}
              <div className="border-2 border-dashed border-white/10 hover:border-lime-400 bg-[#0A0A0A]/40 rounded-none p-6 text-center cursor-pointer relative group transition-all">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                
                {uploading ? (
                  <div className="flex flex-col items-center justify-center py-2 space-y-2">
                    <Loader2 className="w-8 h-8 text-lime-400 animate-spin" />
                    <p className="text-xs text-white/40 font-mono">Procesando archivo...</p>
                  </div>
                ) : uploadedFile ? (
                  <div className="flex flex-col items-center justify-center py-2 space-y-1.5">
                    <Check className="w-8 h-8 text-black border border-lime-400 rounded-none p-1.5 bg-lime-400" />
                    <p className="text-xs text-white font-bold">{uploadedFile}</p>
                    <p className="text-[10px] text-white/30">Clic o arrastra para reemplazar</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-2 space-y-2">
                    <Upload className="w-8 h-8 text-white/30 group-hover:text-lime-400 transition-colors" />
                    <div>
                      <p className="text-xs text-white font-bold font-sans">Arrastra tu captura o presiona para buscar</p>
                      <p className="text-[10px] text-white/30 mt-1">Formatos admitidos: JPG, PNG, PDF de hasta 5MB</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Op Code */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Nro de Operación / Código de Operación</label>
                <input
                  type="text"
                  placeholder="Ej: 83294821"
                  value={opNumber}
                  onChange={(e) => setOpNumber(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-lime-400 font-mono"
                />
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="flex items-center gap-1 text-white/40 hover:text-white font-sans text-xs font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Atrás</span>
                </button>

                <button
                  type="submit"
                  id="btn-complete-checkout"
                  className="flex items-center gap-1.5 bg-lime-400 text-black hover:bg-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-none shadow-lg transition-colors cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Finalizar Contratación</span>
                </button>
              </div>
            </form>
          )
        )}

      </div>
    </div>
  );
}
