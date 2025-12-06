import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing in process.env");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateStyledPhoto = async (
  base64Image: string,
  stylePrompt: string,
  mimeType: string = 'image/jpeg'
): Promise<string> => {
  const ai = getAiClient();
  
  // Clean base64 string if it contains the header
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Mapped to "nano banana"
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64,
            },
          },
          {
            text: `Generate a high-quality, photorealistic image based on the input portrait. 
            Maintain the facial features and identity of the person in the input image.
            Apply this specific style: ${stylePrompt}. 
            Ensure the output is a high-resolution portrait.`
          },
        ],
      },
      // Nano Banana (Flash Image) does not support responseSchema or responseMimeType for images yet in the same way as text
      // It returns the image in the parts.
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};