import { GoogleGenerativeAI } from '@google/generative-ai';
import geminiConfig from '../config/gemini.js';

class GeminiService {
  constructor() {
    this.genAI = null;
    this.model = null;
  }

  initialize() {
    if (!geminiConfig.apiKey || geminiConfig.apiKey === 'your_gemini_api_key_here') {
      throw new Error('GEMINI_API_KEY is not set in environment variables. Please add your API key to .env file');
    }
    
    // Validate API key format
    if (!geminiConfig.apiKey.startsWith('AIza')) {
      console.warn('⚠️  Warning: API key format may be incorrect. Gemini API keys typically start with "AIza"');
    }
    
    if (!this.genAI) {
      try {
        this.genAI = new GoogleGenerativeAI(geminiConfig.apiKey);
        this.model = this.genAI.getGenerativeModel({ model: geminiConfig.model });
        console.log('✅ Gemini service initialized with model:', geminiConfig.model);
      } catch (initError) {
        console.error('❌ Failed to initialize Gemini service:', initError.message);
        throw new Error(`Failed to initialize Gemini API: ${initError.message}`);
      }
    }
  }

  async analyzeUpdate(taskDescription, todaysUpdate, previousUpdates = []) {
    try {
      // Initialize on first use
      this.initialize();
      
      const prompt = this.buildPrompt(taskDescription, todaysUpdate, previousUpdates);
      
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      
      if (!response) {
        throw new Error('No response received from Gemini API');
      }
      
      const text = response.text();
      
      if (!text) {
        throw new Error('Empty response from Gemini API');
      }

      // Try to find the JSON part of the AI response.
            let analysisResult;
      try {
        // Extract JSON from response (handle cases where response might have extra text)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          analysisResult = JSON.parse(jsonMatch[0]);
        } else {
          // If no JSON found, create structured response from text
          analysisResult = {
            status: 'unknown',
            analysis: text,
            reason: 'Could not parse JSON response'
          };
        }
      } catch (parseError) {
        // If JSON parsing fails, return the text with a default status
        analysisResult = {
          status: 'unknown',
          analysis: text,
          reason: 'Response parsing error'
        };
      }

      return {
        success: true,
        analysis: analysisResult,
      };
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Check for specific Gemini API errors
      if (error.message.includes('API_KEY') || error.message.includes('API key')) {
        throw new Error('GEMINI_API_KEY is invalid or not properly configured. Please check your API key in the .env file');
      }
      
      if (error.message.includes('quota') || error.message.includes('rate limit')) {
        throw new Error('Gemini API quota exceeded. Please check your API usage limits');
      }
      
      throw new Error(`Failed to analyze update: ${error.message}`);
    }
  }

  buildPrompt(taskDescription, todaysUpdate, previousUpdates) {
    let prompt = `You are an AI that analyzes daily employee task updates. Your job is to evaluate if the update is correct, wrong, repeated, missing, or irrelevant.

Task Description: ${taskDescription}

Today's Update: ${todaysUpdate}
`;

    if (previousUpdates && previousUpdates.length > 0) {
      prompt += `\nPrevious Updates:\n`;
      previousUpdates.forEach((update, index) => {
        prompt += `${index + 1}. ${update}\n`;
      });
    }

    prompt += `\nAnalyze this update and determine: Is this update correct, wrong, repeated, missing, or irrelevant?

You must respond with ONLY a valid JSON object in this exact format:
{
  "status": "correct" | "wrong" | "repeated" | "missing" | "irrelevant",
  "confidence": 0.0-1.0,
  "reason": "Brief explanation of your assessment",
  "details": "Detailed analysis of why you chose this status",
  "suggestions": "Any recommendations or suggestions"
}

Important: 
- "status" must be exactly one of: "correct", "wrong", "repeated", "missing", or "irrelevant"
- "confidence" is a number between 0.0 and 1.0 indicating how confident you are
- Respond with ONLY the JSON object, no additional text before or after`;

    return prompt;
  }
}

export default new GeminiService();

