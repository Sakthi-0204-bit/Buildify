import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";
import { BusinessData } from "../types";

// --- DEMO MODE STATE ---
let isDemoMode = false;

export const setDemoMode = (enabled: boolean) => {
  isDemoMode = enabled;
};

export const getDemoMode = () => isDemoMode;

export const setTutorialMode = (enabled: boolean) => {
  isDemoMode = enabled;
};

export const getTutorialMode = () => isDemoMode;

// Initialize Gemini Client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey && !isDemoMode) {
    throw new Error("API Key is missing. Please enable 'Demo Mode' in Settings to test the app without a key.");
  }
  return new GoogleGenAI({ apiKey: apiKey || 'dummy' });
};

// --- Text & Search ---

export const generateBusinessPlan = async (idea: string, industry: string): Promise<{ text: string; sources?: any[] }> => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 1500));
    return {
      text: `[DEMO MODE ANALYSIS]\n\n**Executive Summary:**\nYour concept for "${idea}" in the ${industry} sector shows promise. The market trend is shifting towards personalized experiences, which aligns with your vision.\n\n**Key Competitors:**\n• MarketLeader Inc.\n• NichePlayer Co.\n• TraditionalAlternative Ltd.\n\n**Unique Value Proposition:**\nBy leveraging AI-driven efficiency, you can undercut legacy competitors while offering superior user experience.\n\n(Enable a valid API Key in production for real-time analysis)`,
      sources: [
        { title: "Demo Market Report 2026", uri: "#" },
        { title: "Industry Analysis", uri: "#" }
      ]
    };
  }

  const ai = getClient();
  const prompt = `Act as a senior business consultant. 
  Provide a **concise executive summary** (max 200 words) for this business idea: "${idea}" in the "${industry}" industry.
  Include 3 short bullet points for Key Competitors and 1 sentence for the Unique Value Proposition.
  Do not be verbose. Keep it punchy and strategic.
  Use Google Search to find real, up-to-date info.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean);
    return { text: response.text || "No response generated.", sources };
  } catch (error: any) {
    console.error("Plan Gen Error:", error);
    throw new Error(error.message || "Failed to generate business plan");
  }
};

export const generateBrandIdentity = async (description: string): Promise<{ names: string[], taglines: string[] }> => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 1200));
    return {
      names: ["Vanguard", "Novus", "ApexLogic", "Strata", "Echo"],
      taglines: [
        "Building the future today.",
        "Simply intelligent.",
        "Beyond boundaries.",
        "Your vision, realized.",
        "Excellence in every step."
      ]
    };
  }

  const ai = getClient();
  const prompt = `Generate 5 creative business names and 5 catchy taglines for this business: ${description}.
  Return strictly JSON in the following format:
  { "names": ["name1", "name2"...], "taglines": ["tag1", "tag2"...] }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            names: { type: Type.ARRAY, items: { type: Type.STRING } },
            taglines: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return { names: [], taglines: [] };
  } catch (error: any) {
    console.error("Brand Gen Error:", error);
    throw new Error(error.message || "Failed to generate brand identity");
  }
};

export const generateUISuggestion = async (data: BusinessData) => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 2000));
    return {
      colors: [
        { name: "Midnight Indigo", hex: "#1e1b4b" },
        { name: "Electric Purple", hex: "#7c3aed" },
        { name: "Vibrant Pink", hex: "#db2777" },
        { name: "Slate Grey", hex: "#cbd5e1" }
      ],
      fonts: { heading: "Inter", body: "Roboto" },
      layout: "A modern split-screen layout with high-contrast typography and glassmorphism elements.",
      heroCopy: `Experience the future of ${data.industry || 'Business'}.`
    };
  }

  const ai = getClient();
  const prompt = `Act as a professional UI/UX Designer.
  Create a visual identity and website structure for a business named "${data.name}" in the "${data.industry}" industry.
  Context: ${data.description}.
  
  Return a JSON object with:
  1. colors: Array of 4 hex codes with names (Primary, Secondary, Accent, Background).
  2. fonts: Recommended Google Font pairing (heading, body).
  3. layout: A brief description of the landing page structure (max 3 sentences).
  4. heroCopy: A compelling headline for the hero section.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colors: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: { name: { type: Type.STRING }, hex: { type: Type.STRING } }
              } 
            },
            fonts: { 
              type: Type.OBJECT,
              properties: { heading: { type: Type.STRING }, body: { type: Type.STRING } }
            },
            layout: { type: Type.STRING },
            heroCopy: { type: Type.STRING }
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("Empty response from model");
  } catch (error: any) {
    console.error("UI Gen Error:", error);
    throw new Error(error.message || "Failed to generate UI suggestions");
  }
}

// --- Chat Assistant ---

export const createChat = (context: string) => {
  if (isDemoMode) {
    return {
      sendMessage: async ({ message }: any) => {
        await new Promise(r => setTimeout(r, 800));
        return { text: `[DEMO] I received your message: "${message}". In full mode, I would provide tailored advice for your project in the ${context.split('.')[2] || 'business'} sector.` };
      }
    } as any;
  }

  const ai = getClient();
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are Buildify AI, a helpful business assistant. 
      The user is working on a project with this context: ${context}.
      Help them refine their ideas, write copy, or solve business problems. Keep answers concise and actionable.`
    }
  });
};

// --- Image Generation & Editing ---

export const generateLogo = async (description: string, style: string): Promise<string> => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 2000));
    // Return a placeholder image
    return `https://placehold.co/512x512/1e1b4b/FFF?text=${encodeURIComponent("LOGO\n" + style)}`;
  }

  const ai = getClient();
  const prompt = `Design a professional, modern logo for a business described as: ${description}. Style: ${style}. Minimalist, vector art style, white background.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated in response");
  } catch (error: any) {
    console.error("Logo Gen Error:", error);
    throw new Error(error.message || "Failed to generate logo");
  }
};

export const editImageWithPrompt = async (base64Image: string, instruction: string): Promise<string> => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 2000));
    // Just return the same image or a placeholder in demo
    return base64Image;
  }

  const ai = getClient();
  const data = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/png', data: data } },
          { text: instruction }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No edited image returned");
  } catch (error: any) {
    console.error("Edit Image Error:", error);
    throw new Error(error.message || "Failed to edit image");
  }
};

// --- Video Generation (Veo) ---

export const generateVeoVideo = async (imageFile: File, prompt: string): Promise<string> => {
  if (isDemoMode) {
    await new Promise(r => setTimeout(r, 3000));
    // Return a sample video URL (using a placeholder or Big Buck Bunny clip for demo)
    return "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
  }

  const ai = getClient(); 
  
  const arrayBuffer = await imageFile.arrayBuffer();
  const base64String = btoa(
    new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
  );

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt || "Animate this image cinematically",
      image: {
        imageBytes: base64String,
        mimeType: imageFile.type,
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) throw new Error("Video generation failed");

    // Must append key here as well for the fetch
    const apiKey = process.env.API_KEY;
    const response = await fetch(`${videoUri}&key=${apiKey}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error: any) {
    console.error("Veo Error:", error);
    throw new Error(error.message || "Failed to generate video");
  }
};

// --- Live API (Voice Consultant) ---

function floatTo16BitPCM(output: DataView, offset: number, input: Float32Array) {
    for (let i = 0; i < input.length; i++, offset += 2) {
        const s = Math.max(-1, Math.min(1, input[i]));
        output.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
}
function base64ToUint8Array(base64: string) {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

// Logic to handle audio playback queue to ensure smooth streaming
let nextStartTime = 0;

export const connectToLiveAPI = async (
  onAudioData: (buffer: AudioBuffer) => void,
  onClose: () => void
): Promise<{ sendAudio: (data: Float32Array) => void; close: () => void }> => {
  if (isDemoMode) {
    console.warn("Live API not supported in Demo Mode");
    throw new Error("Voice Consultant requires a valid API Key. (Demo Mode active: Live API disabled)");
  }

  const ai = getClient();
  
  // Create output context HERE so we can manage the queue properly
  const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  
  // Ensure AudioContext is resumed (browser policy)
  if (outputAudioContext.state === 'suspended') {
      await outputAudioContext.resume();
  }

  const outputNode = outputAudioContext.createGain();
  outputNode.connect(outputAudioContext.destination);
  
  nextStartTime = outputAudioContext.currentTime;

  try {
    const session = await ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
        },
        systemInstruction: "You are an expert business strategy consultant. Be professional, concise, and helpful.",
      },
      callbacks: {
        onopen: () => console.log("Live Session Opened"),
        onmessage: async (msg) => {
          const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (audioData) {
            const rawBytes = base64ToUint8Array(audioData);
            const dataInt16 = new Int16Array(rawBytes.buffer);
            const float32 = new Float32Array(dataInt16.length);
            for(let i=0; i<dataInt16.length; i++) {
               float32[i] = dataInt16[i] / 32768.0;
            }
            
            const audioBuffer = outputAudioContext.createBuffer(1, float32.length, 24000);
            audioBuffer.getChannelData(0).set(float32);
            
            // Queuing Logic
            const source = outputAudioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(outputNode);
            
            const now = outputAudioContext.currentTime;
            // If next start time is in the past, reset it to now
            if (nextStartTime < now) {
              nextStartTime = now;
            }
            
            source.start(nextStartTime);
            nextStartTime += audioBuffer.duration;
            
            if (onAudioData) onAudioData(audioBuffer);
          }
        },
        onclose: () => {
          console.log("Live Session Closed");
          onClose();
        },
        onerror: (e) => console.error("Live Error", e),
      }
    });

    return {
      sendAudio: async (data: Float32Array) => {
        const pcmBuffer = new ArrayBuffer(data.length * 2);
        const dataView = new DataView(pcmBuffer);
        floatTo16BitPCM(dataView, 0, data);
        
        let binary = '';
        const bytes = new Uint8Array(pcmBuffer);
        const len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        const b64 = btoa(binary);

        session.sendRealtimeInput({
          media: {
            mimeType: "audio/pcm;rate=16000",
            data: b64
          }
        });
      },
      close: async () => {
        session.close();
        outputAudioContext.close();
      }
    };
  } catch (err) {
    // If the connection fails, verify we clean up the audio context we created
    outputAudioContext.close();
    throw err;
  }
};