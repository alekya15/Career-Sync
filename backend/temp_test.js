import 'dotenv/config';
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

async function testGeneration() {
  try {
    const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    console.log("Starting test generation...");
    
    const prompt = `Generate a 5-question technical placement quiz for a computer science student focusing on the topic "Python" at Medium difficulty.
    Provide a mix of multiple-choice (mcq) and coding questions. You MUST include at least 2 coding questions that require writing actual code specifically in "Python".
    Return ONLY a JSON object with this exact structure:
    {
      "questions": [
        {
          "type": "mcq", // OR "coding"
          "question": "The question text",
          "options": ["Option A", "Option B", "Option C", "Option D"], // Empty array for coding
          "correctAnswer": "The index (stringified) or short key phrase expected"
        }
      ]
    }`;

    const response = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            questions: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  type: { type: SchemaType.STRING },
                  question: { type: SchemaType.STRING },
                  options: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                  correctAnswer: { type: SchemaType.STRING } 
                },
                required: ["type", "question", "options", "correctAnswer"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    console.log("Success! Response:");
    console.log(response.response.text());
  } catch (error) {
    console.error("FATAL SDK ERROR:");
    console.error(error);
  }
}

testGeneration();
