
import React, { useState, useEffect } from 'react';
import { ChevronRight, Code, BrainCircuit, Sparkles, Loader2, CheckCircle2, XCircle, Lightbulb, ArrowLeft } from 'lucide-react';
import { generateQuizQuestions, evaluateCodingAnswer } from '../services/gemini';
import { QuizQuestion, QuizResult } from '../types';

interface DeepDiveQuizProps {
  topics: string[];
  onBack: () => void;
  onComplete: (results: QuizResult[]) => void;
}

const DeepDiveQuiz: React.FC<DeepDiveQuizProps> = ({ topics, onBack, onComplete }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [userAnswer, setUserAnswer] = useState('');
  const [results, setResults] = useState<QuizResult[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState<{ isCorrect: boolean; feedback: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      const q = await generateQuizQuestions(topics);
      setQuestions(q);
      setIsLoading(false);
    };
    fetchQuestions();
  }, [topics]);

  const currentQuestion = questions[currentIndex];

  const handleSubmit = async () => {
    if (!userAnswer.trim()) return;

    setIsEvaluating(true);
    let evaluation;

    if (currentQuestion.type === 'multiple-choice') {
      const isCorrect = userAnswer === currentQuestion.correctAnswer;
      evaluation = {
        isCorrect,
        feedback: isCorrect ? "Correct! Great job." : `Incorrect. The correct answer was: ${currentQuestion.correctAnswer}`
      };
    } else {
      evaluation = await evaluateCodingAnswer(currentQuestion.question, userAnswer);
    }

    const result: QuizResult = {
      questionId: currentQuestion.id,
      answer: userAnswer,
      isCorrect: evaluation.isCorrect,
      feedback: evaluation.feedback
    };

    setResults([...results, result]);
    setCurrentFeedback(evaluation);
    setIsEvaluating(false);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setCurrentFeedback(null);
      setShowHint(false);
    } else {
      onComplete(results);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white">
        <Loader2 size={64} className="text-indigo-500 animate-spin mb-6" />
        <h2 className="text-2xl font-bold animate-pulse">Generating your personalized technical challenge...</h2>
        <p className="text-slate-400 mt-2">Focusing on: {topics.join(', ')}</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white">
        <XCircle size={64} className="text-red-500 mb-6" />
        <h2 className="text-2xl font-bold">Failed to generate questions.</h2>
        <button onClick={onBack} className="mt-6 px-8 py-3 bg-white text-slate-900 rounded-xl font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 md:p-12 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
              {currentQuestion.type === 'coding' ? <Code size={24} /> : <BrainCircuit size={24} />}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Challenge {currentIndex + 1} / {questions.length}</span>
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">{currentQuestion.topic}</h3>
            </div>
          </div>
          <div className="h-2 w-32 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500" 
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-12 mb-8 relative overflow-hidden">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight">
            {currentQuestion.question}
          </h2>

          {currentQuestion.type === 'multiple-choice' ? (
            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options?.map((option, idx) => (
                <button
                  key={idx}
                  disabled={!!currentFeedback}
                  onClick={() => setUserAnswer(option)}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    userAnswer === option 
                      ? 'bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  } ${currentFeedback ? 'cursor-not-allowed opacity-80' : ''}`}
                >
                  <span className="font-bold mr-4 opacity-50">{String.fromCharCode(65 + idx)}.</span>
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Write your code below</span>
                {currentQuestion.hint && (
                  <button 
                    onClick={() => setShowHint(!showHint)}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Lightbulb size={14} /> {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                )}
              </div>
              {showHint && (
                <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-sm text-indigo-200 mb-4 animate-in fade-in slide-in-from-top-2">
                  <strong>Hint:</strong> {currentQuestion.hint}
                </div>
              )}
              <textarea
                disabled={!!currentFeedback}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder={currentQuestion.codeTemplate || "// Type your solution here..."}
                className="w-full h-64 bg-slate-950 border border-white/10 rounded-2xl p-6 font-mono text-indigo-300 placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
              />
            </div>
          )}

          {currentFeedback && (
            <div className={`mt-8 p-6 rounded-2xl border animate-in zoom-in-95 duration-300 ${
              currentFeedback.isCorrect 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
              <div className="flex items-start gap-4">
                {currentFeedback.isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                <div>
                  <h4 className="font-bold mb-1">{currentFeedback.isCorrect ? 'Excellent!' : 'Not quite right'}</h4>
                  <p className="text-sm opacity-90 leading-relaxed">{currentFeedback.feedback}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          {!currentFeedback ? (
            <button
              disabled={!userAnswer || isEvaluating}
              onClick={handleSubmit}
              className="px-12 py-4 bg-indigo-500 text-white font-black rounded-2xl hover:bg-indigo-400 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed uppercase text-xs tracking-widest shadow-xl shadow-indigo-500/20"
            >
              {isEvaluating ? (
                <>Evaluating <Loader2 size={18} className="animate-spin" /></>
              ) : (
                <>Submit Answer <ChevronRight size={18} /></>
              )}
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="px-12 py-4 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-3 uppercase text-xs tracking-widest"
            >
              {currentIndex === questions.length - 1 ? 'Finish Challenge' : 'Next Question'}
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-400/5 blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default DeepDiveQuiz;
