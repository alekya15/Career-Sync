import { GoogleGenAI, Type } from "@google/genai";

// @desc    Generate a 5-question technical quiz for a weak skill
// @route   POST /api/quiz/generate
// @access  Public (Can be protected with JWT later)
export const generateQuiz = async (req, res) => {
  try {
    const { skillName, difficulty, format } = req.body;

    if (!skillName || !difficulty || !format) {
      return res.status(400).json({ message: 'Missing required quiz parameters.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: 'GEMINI_API_KEY is not configured in the backend' });
    }

    let formatPrompt = '';
    if (format === 'MCQ') {
      formatPrompt = 'Provide EXACTLY 5 multiple-choice (mcq) questions. Do NOT provide any coding questions.';
    } else if (format === 'Coding') {
      formatPrompt = `Provide EXACTLY 5 coding questions that require writing actual code specifically in "${skillName}". Do NOT provide any mcq questions.`;
    } else {
      formatPrompt = `Provide a mix of multiple-choice (mcq) and coding questions. You MUST include at least 2 coding questions that require writing actual code specifically in "${skillName}".`;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // We expect the frontend to read an array directly.
    const prompt = `Generate a 5-question technical placement quiz for a computer science student focusing on the topic "${skillName}" at ${difficulty} difficulty.
    ${formatPrompt}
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

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING } 
                },
                required: ["type", "question", "options", "correctAnswer"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    let quizData = [];
    try {
      const textResponse = response.text || "{}";
      const cleanJson = textResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      quizData = parsed.questions || [];
      
      // Normalize correct answers just in case
      quizData.forEach((q) => {
         if (q.type === 'mcq' && typeof q.correctAnswer === 'string') {
            q.correctAnswer = parseInt(q.correctAnswer, 10) || 0;
         }
      });
      res.json(quizData);
    } catch (parseError) {
      console.error("Quiz Parse Error", parseError);
      res.status(500).json({ message: "Failed to parse quiz response from AI" });
    }

  } catch (error) {
    console.error("Quiz Generation Error:", error);
    res.status(500).json({ message: 'Error generating quiz', error: error.message });
  }
};
