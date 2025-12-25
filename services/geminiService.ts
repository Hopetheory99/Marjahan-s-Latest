import { GoogleGenAI, Type } from '@google/genai';
import { Product } from '../types';
import { PRODUCTS } from '../constants';

const extractJson = (text: string) => {
  try {
    const match = text.match(/\[[\s\S]*\]|\{[\s\S]*\}/);
    if (!match) return null;
    return JSON.parse(match[0]);
  } catch (e) {
    console.error('JSON Parse Error:', e);
    return null;
  }
};

/**
 * Anti-gravity AI Manager Engine
 * Uses gemini-3-pro-preview for complex store management reasoning.
 */
export const getAgentInsights = async (storeData: any) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
      You are the "Anti-gravity AI Manager" for Marjahan's Jewelry Heritage.
      Current Store Metrics: ${JSON.stringify(storeData)}.
      
      Tasks:
      1. Analyze sales vs wishlist trends.
      2. Predict which heritage item will be "Most Desired" next week.
      3. Suggest a luxury marketing strategy for Dhaka high-society.
      
      Return a JSON object:
      {
        "status": "Optimal" | "Action Required",
        "marketSentiment": string,
        "recommendation": string,
        "topPerformer": string,
        "efficiencyScore": number
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            marketSentiment: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            topPerformer: { type: Type.STRING },
            efficiencyScore: { type: Type.NUMBER },
          },
          required: [
            'status',
            'marketSentiment',
            'recommendation',
            'topPerformer',
            'efficiencyScore',
          ],
        },
      },
    });

    return extractJson(response.text);
  } catch (error) {
    console.error('Agent Manager Logic Failure:', error);
    return null;
  }
};

/**
 * AI Recommendations Engine
 */
export const getAIRecommendations = async (
  userInterests: string[],
  currentCart: Product[]
) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `User interests: ${userInterests.join(', ')}. Cart: ${currentCart.map((i) => i.name).join(', ')}. 
    Suggest 3 unique items from this catalog: ${JSON.stringify(PRODUCTS.map((p) => ({ id: p.id, name: p.name, category: p.category })))}. 
    Return a JSON array of objects: { "productId": string, "reason": string }. 
    Brand: Marjahan's (Luxury at Affordability). Style: Heritage 2025.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              productId: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ['productId', 'reason'],
          },
        },
      },
    });

    return (
      extractJson(response.text) ||
      PRODUCTS.filter((p) => p.isFeatured)
        .slice(0, 3)
        .map((p) => ({
          productId: p.id,
          reason: 'Our most coveted heritage piece.',
        }))
    );
  } catch (error) {
    console.error('AI Recommendation Failure:', error);
    return PRODUCTS.filter((p) => p.isFeatured)
      .slice(0, 3)
      .map((p) => ({
        productId: p.id,
        reason: 'A timeless heritage signature.',
      }));
  }
};

/**
 * Smart Chatbot with Google Search Grounding
 */
export const chatWithAssistant = async (message: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `You are the Marjahan's Heritage Assistant. 
        Brand Identity: Marjahan's (Legacy since 1994). Slogan: "WHERE LUXURY MEETS AFFORDABILITY".
        
        PROTOCOLS:
        1. Greet with "Assalamu Alaikum". Tone is Regal and Hospitable.
        2. Refer to customers as "Guest" or "Respected Guest".
        3. Provide current Dhaka gold rates using grounding.
        4. Refer to Facebook flagship: Marjahans2025 (https://www.facebook.com/Marjahans2025/).
        5. Use [[ID]] to suggest products. IDs available: ${PRODUCTS.map((p) => `${p.name} [[${p.id}]]`).join(', ')}.`,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || '';
    const productMatches = text.match(/\[\[(\d+)\]\]/g);
    const suggestedProductIds = productMatches
      ? Array.from(new Set(productMatches.map((m) => m.replace(/[\[\]]/g, ''))))
      : [];

    return {
      text: text.replace(/\[\[(\d+)\]\]/g, '').trim(),
      suggestedProductIds,
      sources:
        response.candidates?.[0]?.groundingMetadata?.groundingChunks
          ?.filter((chunk: any) => chunk.web)
          .map((chunk: any) => ({
            title: chunk.web.title,
            uri: chunk.web.uri,
          })) || [],
    };
  } catch (error) {
    return {
      text: 'Assalamu Alaikum. I am experiencing a brief moment of silence in our archives. Please reach our human concierges at our Facebook flagship (Marjahans2025) for immediate assistance.',
      suggestedProductIds: [],
      sources: [],
      isFallback: true,
    };
  }
};

/**
 * Bespoke Consultant Image Generation
 */
export const generateBespokeDesign = async (description: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A ultra-luxury handcrafted jewelry piece, ${description}, 22K gold textures, emerald and ruby details, studio lighting, white background.`,
          },
        ],
      },
      config: { imageConfig: { aspectRatio: '1:1' } },
    });

    const part = response.candidates?.[0]?.content?.parts.find(
      (p) => p.inlineData
    );
    return part ? `data:image/png;base64,${part.inlineData.data}` : null;
  } catch (error) {
    console.error('Design Generation Error:', error);
    return null;
  }
};
