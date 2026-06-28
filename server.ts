import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Generate Brief using Gemini API
app.post("/api/generate-brief", async (req, res) => {
  const { businessName, category, targetAudience, goals, brandTone } = req.body;

  if (!businessName || !category || !targetAudience) {
    return res.status(400).json({ error: "Faltan campos requeridos (nombre, categoría o público objetivo)." });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    // Graceful fallback if API key is not configured, returning a beautiful custom brief so the app remains fully functional and testable!
    console.warn("GEMINI_API_KEY is not set. Returning high-quality simulated brief response.");
    
    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Tailored simulated brief based on input
    const simulatedBrief = {
      slogan: `"${businessName}: Transforma tu pasión en impacto digital."`,
      brandIdentityTip: `Para el rubro ${category}, te recomendamos una paleta de colores vibrante pero profesional, destacando el contraste entre un tono base oscuro (grafito o azul noche) y un color de acento energético (como naranja neón o turquesa) que transmita modernidad. El logotipo debe ser minimalista, fácil de reconocer en formatos pequeños como fotos de perfil de Instagram o TikTok.`,
      contentPlan: [
        {
          day: "Día 1 - Lanzamiento / Conexión",
          topic: `Presentación de la propuesta de valor única en ${category}`,
          format: "Reel",
          description: "Un video dinámico de 15 segundos mostrando el detrás de escenas de tu negocio, con transiciones rápidas y un audio en tendencia que capte la atención de forma inmediata.",
          hook: "¿Sabías que la mayoría de emprendedores en este sector cometen este error básico? Hoy te enseñamos cómo evitarlo..."
        },
        {
          day: "Día 2 - Educativo / Autoridad",
          topic: `3 Consejos clave para lograr: ${goals || "Crecer exponencialmente"}`,
          format: "Static",
          description: "Una pieza de carrusel visualmente impecable con tipografía sans-serif limpia, donde cada lámina revela un consejo práctico que el cliente pueda aplicar hoy mismo.",
          hook: "Guarda este post: Los 3 secretos que las grandes marcas no quieren que sepas para destacar."
        },
        {
          day: "Día 3 - Conversión / Oferta",
          topic: "Demostración de beneficio e invitación a la acción (CTA)",
          format: "Stories",
          description: "Una secuencia interactiva de stories utilizando encuestas y la caja de preguntas para interactuar directo con el público objetivo, culminando con un enlace directo a WhatsApp.",
          hook: "¡Cupos limitados para asesorías esta semana! Toca aquí y dinos qué es lo que te frena."
        }
      ],
      packageRecommendation: goals?.toLowerCase().includes("seo") || targetAudience?.toLowerCase().includes("escala") 
        ? "Paquete 3 (Premium/Escala)" 
        : "Paquete 2 (Crecimiento)",
      whyThisPackage: `Dado que tu principal meta es "${goals || "profesionalizar tu marca"}" para impactar a "${targetAudience}", necesitas una estrategia consistente con contenido audiovisual de alta frecuencia (posts y videos) combinada con pauta publicitaria activa para acelerar el algoritmo y posicionar tu marca en Cusco y más allá.`
    };

    return res.json({ result: simulatedBrief, simulated: true });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `Actúa como un Director Creativo Senior y experto en Copywriting de la prestigiosa agencia "High Publicity". 
Analiza los siguientes datos de un emprendimiento y genera una propuesta estratégica y creativa de branding y contenido sumamente persuasiva:

- Nombre del Negocio: ${businessName}
- Categoría/Rubro: ${category}
- Público Objetivo: ${targetAudience}
- Metas/Objetivos: ${goals || "Profesionalizar la marca y aumentar visibilidad"}
- Tono de Marca Deseado: ${brandTone || "Profesional y moderno"}

Debes retornar EXACTAMENTE un objeto JSON según el esquema especificado, redactado en un español latinoamericano sumamente persuasivo, profesional y magnético.`;

    const systemInstruction = `Eres el Director Creativo de "High Publicity", una agencia de marketing digital de alto nivel. Tu trabajo es deslumbrar al usuario con una estrategia sumamente profesional, con copywriting persuasivo, moderno, ágil y de alto valor para su negocio, motivándolo a contratar los paquetes de la agencia.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slogan: {
              type: Type.STRING,
              description: "Un eslogan ultra persuasivo e innovador para el negocio."
            },
            brandIdentityTip: {
              type: Type.STRING,
              description: "Un consejo estratégico y detallado sobre el diseño de la identidad visual de la marca y cómo destacar en su rubro."
            },
            contentPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING, description: "Identificador del día o etapa (ej: 'Día 1 - Conexión')." },
                  topic: { type: Type.STRING, description: "Tema central de la publicación." },
                  format: { type: Type.STRING, description: "Formato recomendado: 'Video', 'Static', 'Reel', o 'Stories'." },
                  description: { type: Type.STRING, description: "Detalle estratégico y visual del contenido propuesto." },
                  hook: { type: Type.STRING, description: "El gancho (hook) inicial de copywriting de alto impacto para enganchar al usuario." }
                },
                required: ["day", "topic", "format", "description", "hook"]
              },
              description: "Un plan estratégico de contenido de 3 días para redes sociales."
            },
            packageRecommendation: {
              type: Type.STRING,
              description: "Cuál de los paquetes de High Publicity se adapta mejor a este cliente: 'Paquete 1 (Esencial/Lanzamiento)', 'Paquete 2 (Crecimiento)' o 'Paquete 3 (Premium/Escala)'."
            },
            whyThisPackage: {
              type: Type.STRING,
              description: "Explicación persuasiva de por qué ese paquete específico es perfecto para resolver sus dolores y lograr sus metas."
            }
          },
          required: ["slogan", "brandIdentityTip", "contentPlan", "packageRecommendation", "whyThisPackage"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No se recibió respuesta del modelo Gemini.");
    }

    const result = JSON.parse(resultText.trim());
    return res.json({ result, simulated: false });

  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    return res.status(500).json({ error: "Ocurrió un error al procesar el brief inteligente con IA. " + error.message });
  }
});

// Configure Vite or Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
