
import { GoogleGenAI } from "@google/genai";
import { VideoResolution, AspectRatio } from "../types";

/**
 * Checks if the AI Studio environment has a selected API key.
 */
export const checkApiKey = async (): Promise<boolean> => {
  if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
    return await window.aistudio.hasSelectedApiKey();
  }
  return !!process.env.API_KEY;
};

/**
 * Triggers the AI Studio key selection dialog.
 */
export const openApiKeyDialog = async () => {
  if (typeof window.aistudio?.openSelectKey === 'function') {
    await window.aistudio.openSelectKey();
    return true;
  }
  return false;
};

/**
 * The core Forge engine. Generates real MP4 video ads using Gemini Veo.
 */
export const generateProductVideo = async (
  imageData: string, // Base64 including prefix
  prompt: string,
  resolution: VideoResolution = '1080p',
  aspectRatio: AspectRatio = '16:9'
): Promise<string> => {
  // Always create a new instance to ensure we have the latest API key from the environment
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Extract raw base64 and determine mimeType
  const mimeType = imageData.match(/data:([^;]+);base64/)?.[1] || 'image/png';
  const base64Data = imageData.split(',')[1] || imageData;

  try {
    // 1. Initiate the Video Generation Operation
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      image: {
        imageBytes: base64Data,
        mimeType: mimeType,
      },
      config: {
        numberOfVideos: 1,
        resolution: resolution === '1080p' ? '1080p' : '720p',
        aspectRatio: aspectRatio,
      },
    });

    // 2. Poll for the background process to complete
    // We use a progressive polling strategy to be gentle on the API while remaining responsive
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    // 3. Extract the URI and fetch the actual video bytes
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
      throw new Error("Neural Core failed to return a valid video segment.");
    }

    // 4. Secure the MP4 file
    // As per SDK rules, we must append the API key to the URI to authorize the download
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
      throw new Error(`Extraction failed: ${videoResponse.statusText}`);
    }

    const blob = await videoResponse.blob();
    // Return a local URL that can be played in a <video> tag
    return URL.createObjectURL(blob);
    
  } catch (error: any) {
    console.error("DOPAEM_CORE_ERROR:", error);
    
    // Handle the specific AI Studio case where a key might have expired or not been selected
    if (error.message?.includes("Requested entity was not found") || error.status === 404) {
      await openApiKeyDialog();
      throw new Error("API_KEY_REQUIRED: Please select a valid key and try again.");
    }
    
    throw error;
  }
};
