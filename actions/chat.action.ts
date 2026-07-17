'use server';

import prisma from '../lib/prisma';
import genAI from '../lib/gemini';
import pinecone from '../lib/pinecone';
import groq from '../lib/groq';

export async function askNexus(userId: string, question: string) {
  try {
    console.log(`🧠 [Nexus] User ${userId} asked: "${question}"`);

    // 1. EMBED THE QUESTION (Using Google Gemini - it works perfectly)
    let queryVector: number[] = [];
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
      const embeddingResult = await model.embedContent(question);
      queryVector = embeddingResult.embedding.values;
      console.log("⚡ Question embedded successfully via Google API.");
    } catch (e) {
      console.warn("Embedding question failed, using mock vector.");
      queryVector = Array.from({ length: 3072 }, () => Math.random());
    }

    // 2. SEMANTIC SEARCH (Query Pinecone)
    const index = pinecone.index(process.env.PINECONE_INDEX_NAME!);
    const searchResults = await index.query({
      vector: queryVector,
      topK: 3,
      filter: { userId: userId },
      includeMetadata: true,
    });

    const matchIds = searchResults.matches.map((match) => match.id);

    if (matchIds.length === 0) {
      return { answer: "I don't have any memories stored about this yet.", contextUsed: [] };
    }

    // 3. HYDRATION (Fetch the actual text from PostgreSQL)
    const memories = await prisma.journalEntry.findMany({
      where: { id: { in: matchIds } }
    });

    console.log("📚 [Nexus] Retrieved Context from PostgreSQL:");
    memories.forEach(m => console.log(` - ${m.content.substring(0, 50)}...`));

    const memoryContext = memories.map(m => `- "${m.content}" (Recorded Mood: ${m.moodScore}/10)`).join('\n');

    // 4. SYNTHESIS (Using Groq & LLaMA 3.3)
    console.log("🚀 Sending context to Groq (LLaMA 3.3) for synthesis...");
    const prompt = `
      You are Nexus, a highly analytical and empathetic life operating system. 
      Use ONLY the user's provided memories to answer their question directly, insightfully, and concisely.
      Do not mention that you are an AI. Speak directly to the user about their life.
      
      User's Question: ${question}
      
      Evidence from my memories:
      ${memoryContext}
    `;

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
        temperature: 0.7,
      });

      const aiAnswer = chatCompletion.choices[0]?.message?.content;
      
      if (aiAnswer) {
        console.log(`✅ Synthesized successfully using Groq!`);
        return { answer: aiAnswer, contextUsed: memories };
      }
    } catch (groqError: any) {
      console.warn(`⚠️ Groq API failed: ${groqError.message}`);
    }

    // 5. LOCAL RAG SYNTHESIS (Ultimate Fail-Safe)
    console.warn("🛡️ Cloud generative models failed. Executing Local RAG Synthesis.");
    const fallbackAnswer = `[Offline RAG Synthesis]: I retrieved ${memories.length} relevant memories from your vault. Most notably: "${memories[0].content}" (Mood: ${memories[0].moodScore}/10).`;
    
    return { answer: fallbackAnswer, contextUsed: memories };

  } catch (error: any) {
    console.error("Failed to query Nexus:", error);
    return { error: "Neural link severed. Please try again." };
  }
}
