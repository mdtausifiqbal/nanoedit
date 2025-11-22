import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini 2.5 Flash Image model.
 * @param imageBase64 The base64 encoded image string (raw data, no prefix).
 * @param mimeType The mime type of the image.
 * @param prompt The user's text prompt for editing.
 * @returns The base64 data URL of the generated image.
 */
export const editImageWithGemini = async (
  imageBase64: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      // We generally don't need specific imageConfig for general editing unless requesting specific aspect ratios.
      // For editing, keeping the source aspect ratio is usually implied or handled by the model unless specified.
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const parts = response.candidates[0].content.parts;
    let generatedImageBase64: string | null = null;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        generatedImageBase64 = part.inlineData.data;
        break;
      }
    }

    if (!generatedImageBase64) {
      // Fallback check if there is text explanation of why it failed (e.g. safety)
      const textPart = parts.find(p => p.text);
      if (textPart?.text) {
         throw new Error(`Model returned text instead of image: ${textPart.text}`);
      }
      throw new Error("No image data found in the response.");
    }

    return `data:image/png;base64,${generatedImageBase64}`;

  } catch (error: any) {
    console.error("Gemini Service Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};
