
//This file loads the Gemini API key and model name from .env and makes it available to the entire backend.

// Gemini API configuration
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();
//if the user forget write something in .env file, it will use the default value.
export const geminiConfig = {
  apiKey: process.env.GEMINI_API_KEY || '',
  model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
};

// Log configuration status (without exposing the key)
if (!geminiConfig.apiKey || geminiConfig.apiKey === 'your_gemini_api_key_here') {
  console.warn('⚠️  GEMINI_API_KEY is not set or is using placeholder value');
} else {
  console.log('✅ Gemini API key loaded (key length:', geminiConfig.apiKey.length, 'characters)');
}
  
export default geminiConfig;

