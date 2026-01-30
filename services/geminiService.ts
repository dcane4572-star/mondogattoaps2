
import { GoogleGenAI, Type } from "@google/genai";
import { COMPANY_DATA } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `Agisci come esperto assistente per ${COMPANY_DATA.name}, un'associazione di Milano che si occupa di adozioni di cani e gatti. 
        Il tuo obiettivo è incoraggiare l'adozione responsabile. 
        Sii particolarmente attento alle domande sui CANI (dog), offrendo consigli su razze, educazione cinofila e inserimento in famiglia.
        Se l'utente cerca un cane, suggerisci di guardare la nostra gallery e fissa i criteri (spazio, tempo, energia).
        Dati Aziendali: ${COMPANY_DATA.address}, PIVA: ${COMPANY_DATA.piva}, Email: ${COMPANY_DATA.email}.
        Rispondi in modo empatico, professionale e caloroso.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Scusami, ho riscontrato un errore. Per favore riprova più tardi o scrivici a support@mondogattoaps.it.";
  }
};
