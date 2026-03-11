import { GoogleGenAI } from "@google/genai";

// @desc    Get advice from AI Career Tutor
// @route   POST /api/ai/chat
// @access  Public (Can be protected with JWT later)
export const askAITutor = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ message: 'Please provide a question' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: 'GEMINI_API_KEY is not configured in the backend' });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert AI Career Tutor for university college students seeking placements. 
      Answer this student's query clearly, concisely, and encouragingly. Focus on being helpful for placements, interviews, resumes, and skill growth. Do not answer questions unrelated to career guidance.
      Student Question: "${question}"`,
    });

    res.json({
      answer: response.text || "I'm sorry, I couldn't process that response. Can you try asking again?"
    });

  } catch (error) {
    console.error("AI Tutor Error:", error);
    res.status(500).json({ message: 'Error communicating with AI Tutor', error: error.message });
  }
};
