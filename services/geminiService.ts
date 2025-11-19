
interface GrowthPlanStep {
  step: number;
  action: string;
  description: string;
}

interface AnalysisResult {
  overallReview: string;
  seoOpportunities: string[];
  thumbnailSuggestions: string[];
  titleOptimizations: string[];
  tagRecommendations: string[];
  growthPlan: GrowthPlanStep[];
}

export const analyzeChannel = async (channelUrl: string): Promise<AnalysisResult> => {
  // Dynamically import the module to prevent any top-level execution errors during app load.
  const { GoogleGenAI, Type } = await import('@google/genai');

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
        overallReview: { type: Type.STRING, description: "A brief, encouraging overview of the channel's potential and current state in 2-3 sentences." },
        seoOpportunities: {
            type: Type.ARRAY,
            description: "Actionable SEO improvements for video descriptions, titles, and channel keywords. Provide at least 3 distinct points.",
            items: { type: Type.STRING }
        },
        thumbnailSuggestions: {
            type: Type.ARRAY,
            description: "Specific, creative suggestions for improving click-through rate with better thumbnails. Provide at least 3 distinct points.",
            items: { type: Type.STRING }
        },
        titleOptimizations: {
            type: Type.ARRAY,
            description: "Examples and strategies for writing more compelling and searchable video titles. Provide at least 3 distinct points.",
            items: { type: Type.STRING }
        },
        tagRecommendations: {
            type: Type.ARRAY,
            description: "A list of 5-10 relevant, high-ranking tags the creator should consider using based on their niche.",
            items: { type: Type.STRING }
        },
        growthPlan: {
            type: Type.ARRAY,
            description: "A 4-step, actionable weekly growth plan for the creator to follow.",
            items: {
                type: Type.OBJECT,
                properties: {
                    step: { type: Type.INTEGER, description: "The step number (e.g., 1)." },
                    action: { type: Type.STRING, description: "A short, actionable title for the step." },
                    description: { type: Type.STRING, description: "A detailed description of the action to take." }
                },
                required: ['step', 'action', 'description']
            }
        }
    },
    required: ['overallReview', 'seoOpportunities', 'thumbnailSuggestions', 'titleOptimizations', 'tagRecommendations', 'growthPlan']
  };

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are a world-class YouTube growth strategist AI. A user has provided their YouTube channel URL: ${channelUrl}.
    Your task is to perform a comprehensive analysis and provide a detailed growth plan. Assume you have metaphorically 'scanned' all their recent videos to understand their niche and style.
    Your response MUST be in JSON format and adhere to the provided schema. For each section, provide at least 3-5 actionable and specific suggestions.
    Be creative, insightful, and encouraging. For example, instead of saying 'use better thumbnails', suggest a concrete style like 'Adopt high-contrast thumbnails with a person's face showing strong emotion, and a bold, 3-word text overlay in a font like "Impact" or "Bebas Neue"'.
    Base your suggestions on the general best practices for a channel that would exist at a URL like the one provided.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    // Basic validation to ensure the result matches the expected structure
    if (!result.growthPlan || !result.seoOpportunities) {
        throw new Error("AI response did not match the expected format.");
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI. The API might be down or the request was malformed.");
  }
};
