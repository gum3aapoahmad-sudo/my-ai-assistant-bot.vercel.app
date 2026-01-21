
import { GoogleGenAI, Type, Modality } from "@google/genai";

export async function generateMarketingIdea(
  serviceName: string, 
  businessName: string = "حلبي للخدمات",
  platform: string = "Story",
  tone: string = "Luxurious"
) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
      بصفتك خبير تسويق رقمي في السوق السوري، قم بإنشاء فكرة إعلان جذابة.
      اسم المشروع: ${businessName}
      الخدمة: ${serviceName}
      المنصة المستهدفة: ${platform}
      أسلوب الخطاب: ${tone} (فخامة، شبابي، أو مهني)
      
      المتطلبات:
      1. عنوان قصير ومبهر.
      2. نص إعلاني مقنع يناسب المنصة المختارة.
      3. عبارة حث على اتخاذ إجراء (CTA) تدعو للتواصل عبر واتساب أو الدفع عبر شام كاش.
      الرد يجب أن يكون باللغة العربية حصراً وبأسلوب إبداعي جداً.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING, description: "عنوان جذاب للإعلان" },
            body: { type: Type.STRING, description: "نص الإعلان المقترح" },
            cta: { type: Type.STRING, description: "عبارة الحث على اتخاذ إجراء" }
          },
          required: ["headline", "body", "cta"]
        }
      }
    });

    const text = response.text;
    if (text) {
      return { ...JSON.parse(text), platform };
    }
  } catch (error) {
    console.error("Gemini Text Error:", error);
    return null;
  }
}

export async function generateAdImage(serviceName: string, adText: string, tone: string = "Luxurious") {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    let visualStyle = "dark luxury aesthetic with gold accents and high-end lighting";
    if (tone === "Youthful") visualStyle = "vibrant neon cyberpunk aesthetic with energetic colors and modern motion blur";
    if (tone === "Professional") visualStyle = "clean corporate minimalist aesthetic with soft blues, whites, and sharp focus";

    const prompt = `A professional high-end digital advertisement for "${serviceName}".
    Visual Style: ${visualStyle}.
    Mood: ${tone}.
    The image should have a placeholder for text or contain high-quality 3D icons related to "${serviceName}".
    Luxurious studio photography, 8k resolution, cinematic composition. No low quality, no blur.
    Suitable for an Instagram ${tone === "Youthful" ? "TikTok" : "Story"}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Error:", error);
    return null;
  }
}

export async function editImageWithAI(base64Image: string, mimeType: string, editPrompt: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: `As a professional photo editor for 'Halabi Digital Services', please edit this image according to this request: "${editPrompt}". 
            Maintain the luxurious and professional quality. Return the edited image.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1" // Or maintain original if possible, but 1:1 is safe
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("AI Image Edit Error:", error);
    return null;
  }
}

export async function generateSpeech(textToSpeak: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `بلهجة عربية فخمة ومحترفة، اقرأ النص التالي بوضوح وتأثير: ${textToSpeak}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}

export async function analyzeDesign(base64Image: string, mimeType: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const systemPrompt = `أنت الخبير الإبداعي لموقع 'حلبي للخدمات الرقمية'. حلل التصميم المرفق في الصورة بأسلوب ملهم واحترافي. 
    استخدم التفكير العميق لتحليل العناصر البصرية: (الألوان، التكوين، الإضاءة، والرسالة الإبداعية).
    ركز على تقديم نصائح عملية للتحسين، ثم اربط هذه النصائح بذكاء بخدمات 'حلبي للخدمات'.
    اجعل الرد باللغة العربية بلهجة مهنية وجذابة.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          { text: systemPrompt },
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          } as any
        ],
      },
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
        maxOutputTokens: 35000,
        temperature: 1.0,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Design Analysis Error:", error);
    return "عذراً، حدث خطأ أثناء تحليل الصورة. يرجى المحاولة مرة أخرى.";
  }
}
