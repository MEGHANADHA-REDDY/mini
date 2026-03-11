const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn('⚠️  GEMINI_API_KEY not found in environment variables. AI feedback will be disabled.');
}

// Initialize Gemini AI
let genAI = null;
if (GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

/**
 * Generate AI feedback for a product
 * @param {Object} product - Product object with name, description, price
 * @returns {Promise<string>} AI-generated feedback
 */
exports.generateProductFeedback = async (product) => {
  if (!GEMINI_API_KEY || !genAI) {
    return null;
  }

  try {
    // Try Gemini 2.0/2.5 models first (if API key has access to v2 models)
    // Your API key only has access to version 2+ models
    const modelsToTry = [
      'gemini-2.5-flash',            // Gemini 2.5 Flash
      'gemini-2.0-flash-exp',        // Gemini 2.0 Flash Experimental
      'gemini-2.0-flash-thinking-exp', // Gemini 2.0 Flash Thinking Experimental
      'gemini-2.0-flash',            // Gemini 2.0 Flash
      'gemini-exp-1206',             // Experimental model
      'gemini-1.5-flash',            // Gemini 1.5 Flash (fallback)
      'gemini-1.5-pro',              // Gemini 1.5 Pro (fallback)
      'gemini-pro'                    // Original model (last resort)
    ];
    
    let lastError = null;
    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });

        const prompt = `You are a product evaluation expert. Analyze the following product and provide a brief, helpful feedback (2-3 sentences max) that would help potential buyers understand the product better. Be concise, professional, and focus on key highlights.

Product Name: ${product.name}
Description: ${product.description}
Price: $${product.price}

Provide a brief, insightful feedback about this product:`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const feedback = response.text().trim();

        console.log(`✅ AI feedback generated successfully using ${modelName}`);
        return feedback;
      } catch (modelError) {
        lastError = modelError;
        // Only log if it's not the last model
        if (modelsToTry.indexOf(modelName) < modelsToTry.length - 1) {
          console.warn(`⚠️  Model ${modelName} failed: ${modelError.message}`);
        }
        continue;
      }
    }
    
    // If all models failed, log detailed error
    console.error('❌ All Gemini models failed. Last error:', lastError?.message);
    console.error('💡 Tips:');
    console.error('   1. Verify your GEMINI_API_KEY is correct');
    console.error('   2. Check if your API key has access to Gemini models');
    console.error('   3. Try updating @google/generative-ai: npm install @google/generative-ai@latest');
    console.error('   4. Check available models at: https://ai.google.dev/models');
    
    // Return null on error so product creation doesn't fail
    return null;
  } catch (error) {
    console.error('Error generating Gemini AI feedback:', error.message);
    // Return null on error so product creation doesn't fail
    return null;
  }
};
