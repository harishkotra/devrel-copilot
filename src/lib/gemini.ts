import { GoogleGenAI, Type } from "@google/genai";
import OpenAI from "openai";
import { type AppSettings } from "../types";

const SYSTEM_PROMPT = "You are an expert Developer Relations strategist. Generate structured, actionable outputs tailored for developers. Avoid generic marketing language. Return ONLY valid JSON based on the requested module.";

export type ModuleType = 'content' | 'events' | 'demo';

export interface GenerateParams {
  product_name: string;
  product_description: string;
  target_audience: string;
  goal: string;
  tone: string;
  module: ModuleType;
}

const schemas = {
  content: {
    type: Type.OBJECT,
    properties: {
      contentPlan: { type: Type.STRING, description: "High-level content plan and strategy" },
      twitterThread: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of tweets for a thread" },
      linkedInPost: { type: Type.STRING, description: "A professional LinkedIn post" },
      blogOutline: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Bullet list of blog sections/headings" },
      youtubeScript: { type: Type.STRING, description: "Outline or script for a YouTube video" },
      repurposingIdeas: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Ideas for repurposing this content" },
    },
    required: ["contentPlan", "twitterThread", "linkedInPost", "blogOutline", "youtubeScript", "repurposingIdeas"]
  },
  events: {
    type: Type.OBJECT,
    properties: {
      eventStrategy: { type: Type.STRING, description: "Overall event strategy" },
      eventIdeas: { 
        type: Type.ARRAY, 
        items: { 
          type: Type.OBJECT, 
          properties: { 
            title: { type: Type.STRING }, 
            description: { type: Type.STRING } 
          } 
        } 
      },
      talkOutline: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Bullet list for a talk outline" },
      engagementPlan: { 
        type: Type.OBJECT, 
        properties: {
          before: { type: Type.ARRAY, items: { type: Type.STRING } },
          during: { type: Type.ARRAY, items: { type: Type.STRING } },
          after: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      },
      distributionPlan: { type: Type.ARRAY, items: { type: Type.STRING }, description: "How to distribute the event content" }
    },
    required: ["eventStrategy", "eventIdeas", "talkOutline", "engagementPlan", "distributionPlan"]
  },
  demo: {
    type: Type.OBJECT,
    properties: {
      demoConcepts: { 
        type: Type.ARRAY, 
        items: { 
          type: Type.OBJECT, 
          properties: { 
            title: { type: Type.STRING }, 
            description: { type: Type.STRING } 
          } 
        } 
      },
      selectedDemo: { 
        type: Type.OBJECT, 
        properties: { 
          title: { type: Type.STRING }, 
          description: { type: Type.STRING } 
        } 
      },
      techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
      architecture: { type: Type.STRING, description: "Description of the architecture" },
      userFlow: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Step by step user flow" },
      buildPrompts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Prompts to help build the demo" }
    },
    required: ["demoConcepts", "selectedDemo", "techStack", "architecture", "userFlow", "buildPrompts"]
  }
};

function getAIClient(settings: AppSettings) {
  const provider = settings.activeProvider;
  const config = settings.providers[provider];

  if (provider === 'gemini') {
    const apiKey = config.apiKey || process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Gemini API Key is required");
    return new GoogleGenAI({ apiKey });
  }

  // OpenAI compatible clients
  const baseURL = provider === 'openrouter' 
    ? (config.baseUrl || 'https://openrouter.ai/api/v1')
    : provider === 'ollama'
    ? (config.baseUrl || 'http://localhost:11434/v1')
    : config.baseUrl;

  return new OpenAI({
    apiKey: config.apiKey,
    baseURL,
    dangerouslyAllowBrowser: true
  });
}

export async function generateDevRelStrategy(params: GenerateParams, settings: AppSettings) {
  const prompt = `
Product Name: ${params.product_name}
Product Description: ${params.product_description}
Target Audience: ${params.target_audience}
Goal: ${params.goal}
Tone: ${params.tone}
Module: ${params.module}

Generate the strategy for the requested module.
`;

  const client = getAIClient(settings);
  const provider = settings.activeProvider;
  const model = settings.providers[provider].model || (provider === 'gemini' ? 'gemini-3.1-pro-preview' : 'gpt-4o');

  try {
    if (client instanceof GoogleGenAI) {
      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: schemas[params.module] as any,
        }
      });

      if (!response.text) throw new Error("No response from AI");
      return JSON.parse(response.text);
    } else {
      const response = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No response from AI");
      return JSON.parse(content);
    }
  } catch (error) {
    console.error("Error generating strategy:", error);
    throw error;
  }
}

export async function regenerateSection(params: GenerateParams, sectionKey: string, existingData: any, settings: AppSettings) {
  const prompt = `
Product Name: ${params.product_name}
Product Description: ${params.product_description}
Target Audience: ${params.target_audience}
Goal: ${params.goal}
Tone: ${params.tone}
Module: ${params.module}

Existing Strategy:
${JSON.stringify(existingData, null, 2)}

Task: Regenerate ONLY the "${sectionKey}" section of the strategy. Provide a new, improved version of it. Return ONLY a JSON object with the key "${sectionKey}".
`;

  const client = getAIClient(settings);
  const provider = settings.activeProvider;
  const model = settings.providers[provider].model || (provider === 'gemini' ? 'gemini-3.1-pro-preview' : 'gpt-4o');
  const moduleSchema = schemas[params.module] as any;
  const sectionSchema = moduleSchema.properties[sectionKey];

  try {
    if (client instanceof GoogleGenAI) {
      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              [sectionKey]: sectionSchema
            },
            required: [sectionKey]
          },
        }
      });

      if (!response.text) throw new Error("No response from AI");
      return JSON.parse(response.text)[sectionKey];
    } else {
      const response = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No response from AI");
      return JSON.parse(content)[sectionKey];
    }
  } catch (error) {
    console.error("Error regenerating section:", error);
    throw error;
  }
}
