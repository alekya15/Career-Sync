
import { GoogleGenAI, Type } from "@google/genai";

// Always use new GoogleGenAI({apiKey: process.env.API_KEY}) directly
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCareerPath = async (skills: string[], currentRole: string) => {
  const ai = getAI();
  // Using gemini-3-pro-preview for complex reasoning task (career coaching)
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `As an expert career coach, analyze the following skill set for a candidate aiming to be a ${currentRole}.
    Skills: ${skills.join(', ')}.
    Provide a concise, encouraging high-level summary and 4 specific, actionable points for improvement.
    The response must be in valid JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          actionPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["summary", "actionPoints"]
      }
    }
  });

  // Extracting text output from GenerateContentResponse using .text property
  const text = response.text || "{}";
  try {
    return JSON.parse(text);
  } catch (e) {
    return {
      summary: "Profile analysis in progress.",
      actionPoints: ["Update projects", "Network", "Prepare DSA", "Soft skills"]
    };
  }
};

export const analyzeSurveyResults = async (answers: Record<string, string>) => {
  const ai = getAI();
  const prompt = `Analyze this student's placement readiness survey. 
  Answers: ${JSON.stringify(answers)}.
  Calculate a score (0-100), readiness level, and identify skill gaps and recommended skills.
  Return as JSON.`;

  // Using gemini-3-pro-preview for complex reasoning task (placement readiness evaluation)
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          readinessLevel: { type: Type.STRING, enum: ['Beginner', 'Developing', 'Strong', 'Placement Ready'] },
          analysis: { type: Type.STRING },
          skillGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedQuizTopics: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["score", "readinessLevel", "analysis", "skillGaps", "recommendedSkills"]
      }
    }
  });

  try {
    // Extracting text output from GenerateContentResponse using .text property
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return {
      score: 65,
      readinessLevel: 'Developing',
      analysis: "You have a solid foundation but need more technical depth.",
      skillGaps: ["System Design", "Cloud Architecture"],
      recommendedSkills: ["AWS Fundamentals", "Advanced Node.js"]
    };
  }
};

export const generateQuizQuestions = async (topics: string[]) => {
  const ai = getAI();
  const prompt = `Generate 5 technical interview questions for a student weak in these topics: ${topics.join(', ')}.
  Include at least 2 coding challenges where the student must write a function or code snippet.
  The rest should be multiple choice questions.
  Return as a JSON array of objects with this structure:
  {
    "id": "string",
    "topic": "string",
    "question": "string",
    "type": "multiple-choice" | "coding",
    "options": ["string"] (for mcq),
    "correctAnswer": "string" (for mcq),
    "codeTemplate": "string" (for coding),
    "hint": "string"
  }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            topic: { type: Type.STRING },
            question: { type: Type.STRING },
            type: { type: Type.STRING, enum: ['multiple-choice', 'coding'] },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.STRING },
            codeTemplate: { type: Type.STRING },
            hint: { type: Type.STRING }
          },
          required: ["id", "topic", "question", "type"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    return [];
  }
};

export const evaluateCodingAnswer = async (question: string, answer: string) => {
  const ai = getAI();
  const prompt = `Evaluate this coding answer for the following question.
  Question: ${question}
  Answer: ${answer}
  Determine if it is correct and provide constructive feedback.
  Return as JSON: { "isCorrect": boolean, "feedback": "string" }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isCorrect: { type: Type.BOOLEAN },
          feedback: { type: Type.STRING }
        },
        required: ["isCorrect", "feedback"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { isCorrect: false, feedback: "Could not evaluate answer." };
  }
};
