// List available models using REST API
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('❌ GEMINI_API_KEY is not set');
  process.exit(1);
}

async function listModels() {
  try {
    // Try v1 API endpoint
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`);
    
    if (!response.ok) {
      console.error(`❌ API Error: ${response.status} ${response.statusText}`);
      const errorText = await response.text();
      console.error('Error details:', errorText);
      return;
    }
    
    const data = await response.json();
    
    if (data.models && data.models.length > 0) {
      console.log('✅ Available models:\n');
      data.models.forEach(model => {
        if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes('generateContent')) {
          console.log(`  ✅ ${model.name} - Supports generateContent`);
        }
      });
      
      // Find the best model
      const bestModel = data.models.find(m => 
        m.supportedGenerationMethods && 
        m.supportedGenerationMethods.includes('generateContent') &&
        (m.name.includes('flash') || m.name.includes('pro'))
      );
      
      if (bestModel) {
        const modelName = bestModel.name.replace('models/', '');
        console.log(`\n💡 Recommended model: ${modelName}`);
        console.log(`\nUpdate your .env file with:`);
        console.log(`GEMINI_MODEL=${modelName}`);
      }
    } else {
      console.log('❌ No models found');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

listModels();

