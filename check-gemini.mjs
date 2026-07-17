import fs from 'fs';

// 1. Read .env file directly so we don't need external packages
const envContent = fs.readFileSync('.env', 'utf-8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY\s*=\s*(.*)/);
const apiKey = apiKeyMatch ? apiKeyMatch[1].replace(/["']/g, '').trim() : null;

if (!apiKey) {
  console.error("❌ Could not find GEMINI_API_KEY in your .env file.");
  process.exit(1);
}

console.log("🔍 nah man this is how u do it man think about the precautions Interrogating Google AI Studio for authorized models...\n");

try {
  // 2. Query the raw REST API directly
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
  const data = await response.json();

  if (data.error) {
    console.error("❌ Google API Error:", data.error.message);
    console.error("Status:", data.error.status);
  } else if (data.models) {
    console.log("✅ YOUR AUTHORIZED MODELS:\n");
    
    console.log("--- CHAT MODELS (For chat.actions.ts) ---");
    data.models.forEach(m => {
      if (m.supportedGenerationMethods.includes("generateContent")) {
        console.log(`🔹 ${m.name.replace('models/', '')}`);
      }
    });

    console.log("\n--- EMBEDDING MODELS (For journal.actions.ts) ---");
    data.models.forEach(m => {
      if (m.supportedGenerationMethods.includes("embedContent")) {
        console.log(`🔸 ${m.name.replace('models/', '')}`);
      }
    });
    
    console.log("\n🎯 DIAGNOSTIC COMPLETE: Pick one string from each list above!");
  } else {
    console.log("⚠️ Unexpected response from Google:", data);
  }
} catch (error) {
  console.error("❌ Network or fetch error:", error.message);
}