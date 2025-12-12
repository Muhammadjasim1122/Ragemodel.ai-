// Check available Gemini models
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('❌ GEMINI_API_KEY is not set');
  process.exit(1);
}

console.log('🔍 Testing Gemini models...\n');

const modelsToTest = [
  'gemini-pro',
  'gemini-1.5-pro',
  'gemini-1.5-flash',
  'gemini-1.5-pro-latest',
  'gemini-1.5-flash-latest',
];

async function testModel(modelName) {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });
    
    // Try a simple test
    const result = await model.generateContent('Say "test"');
    const response = await result.response;
    const text = response.text();
    
    console.log(`✅ ${modelName} - WORKS!`);
    return true;
  } catch (error) {
    const errorMsg = error.message.split('\n')[0];
    console.log(`❌ ${modelName} - ${errorMsg}`);
    return false;
  }
}

async function findWorkingModel() {
  for (const model of modelsToTest) {
    const works = await testModel(model);
    if (works) {
      console.log(`\n✅ Found working model: ${model}`);
      console.log(`\nUpdate your .env file with:`);
      console.log(`GEMINI_MODEL=${model}`);
      return model;
    }
  }
  console.log('\n❌ No working models found. Please check your API key permissions.');
}

findWorkingModel();

