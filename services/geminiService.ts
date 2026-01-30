
import { GoogleGenAI } from "@google/genai";
import { COMPANY_DATA } from "../constants";

export const getGeminiResponse = async (prompt: string) => {
  try {
    // Inizializzazione protetta all'interno della chiamata asincrona
    const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
    const ai = new GoogleGenAI({ apiKey: apiKey || '' });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `Agisci come esperto assistente per ${COMPANY_DATA.name}, un'associazione di Milano specializzata nel recupero di cani (dog) e gatti (cat). 
        Il tuo obiettivo primario è l'adozione responsabile, con un focus speciale sui cani. 
        Offri consigli su:
        - Scelta del cane ideale in base allo stile di vita dell'utente.
        - Primi passi dopo l'adozione canina.
        - Educazione cinofila e risoluzione di problemi comportamentali.
        - Cura quotidiana (salute, alimentazione, attività fisica).
        Dati Aziendali per contatti: ${COMPANY_DATA.address}, Email: ${COMPANY_DATA.email}.
        Rispondi sempre in modo empatico, professionale e in lingua ITALIANA.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Mi dispiace, al momento l'assistente cinofilo non è disponibile. Contatta il nostro rifugio via email per informazioni sui nostri cani!";
  }
};
