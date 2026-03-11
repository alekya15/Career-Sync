
export interface InterviewFAQ {
  id: string;
  company: string;
  year: string;
  question: string;
  answer?: string;
  topic: string;
}

export interface JobOpportunity {
  id: string;
  company: string;
  role: string;
  matchPercentage: number;
  status: 'Eligible' | 'Skill Gap';
  tags: string[];
  location?: string;
  duration?: string;
  stipend?: string;
  deadline?: string;
  description?: string;
  requirements?: string[];
  type?: 'Job' | 'Internship' | 'Hackathon';
  eligibility?: {
    cgpa: string;
    years: string[];
    departments: string[];
  };
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  color: string;
  unlocked: boolean;
  desc: string;
}

export interface SkillProgress {
  subject: string;
  userScore: number;
  industryAvg: number;
  fullMark: number;
}

export interface CareerAdvice {
  summary: string;
  actionPoints: string[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  type: 'multiple-choice' | 'coding';
  options?: string[];
  correctAnswer?: string;
  codeTemplate?: string;
  hint?: string;
}

export interface QuizResult {
  questionId: string;
  answer: string;
  isCorrect?: boolean;
  feedback?: string;
}

export interface PlacementReadinessReport {
  score: number;
  readinessLevel: 'Beginner' | 'Developing' | 'Strong' | 'Placement Ready';
  analysis: string;
  skillGaps: string[];
  recommendedSkills: string[];
  suggestedQuizTopics?: string[];
}
