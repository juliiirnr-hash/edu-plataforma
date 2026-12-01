import { useState, useEffect } from 'react';
import type { QuizItem } from '@/schemas/course.schema';

/**
 * Props for QuizComponent
 * @property quiz - Array of quiz questions to render
 * @property onComplete - Callback invoked when all questions are answered correctly (practice mode)
 * @property mode - 'practice' verifica por pregunta con feedback; 'exam' solo junta respuestas sin corregir
 * @property onChange - Callback con cada selección (modo exam, para el evaluador final)
 */
interface QuizComponentProps {
  quiz: QuizItem[];
  onComplete: () => void;
  mode?: 'practice' | 'exam';
  onChange?: (questionId: string, optionId: string) => void;
}

/**
 * QuizComponent renders interactive multiple-choice quizzes for teorico-quiz units.
 * Validates answers, provides visual feedback, and tracks completion progress.
 *
 * @param props - QuizComponentProps containing quiz data and completion callback
 * @returns JSX element rendering the quiz interface
 */
export default function QuizComponent({ quiz, onComplete, mode = 'practice', onChange }: QuizComponentProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [completedQuestions, setCompletedQuestions] = useState<Set<string>>(new Set());
  const [hasCalledOnComplete, setHasCalledOnComplete] = useState(false);
  const isExam = mode === 'exam';

  const handleOptionSelect = (questionId: string, optionId: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [questionId]: optionId
    }));
    onChange?.(questionId, optionId);
  };

  const handleVerify = (questionId: string) => {
    const selectedOptionId = selectedOptions[questionId];
    if (!selectedOptionId) return;

    const question = quiz.find(q => q.id === questionId);
    if (!question) return;

    const selectedOption = question.options.find(opt => opt.id === selectedOptionId);
    const isCorrect = selectedOption?.correct ?? false;

    setSubmittedQuestions(prev => ({
      ...prev,
      [questionId]: true
    }));

    if (isCorrect) {
      setCompletedQuestions(prev => new Set([...prev, questionId]));
    }
  };

  const handleRetry = (questionId: string) => {
    setSelectedOptions(prev => {
      const newState = { ...prev };
      delete newState[questionId];
      return newState;
    });
    setSubmittedQuestions(prev => {
      const newState = { ...prev };
      delete newState[questionId];
      return newState;
    });
  };

  // Invoke callback when all questions are completed (practice mode only)
  useEffect(() => {
    if (isExam) return;
    const allCompleted = completedQuestions.size === quiz.length && quiz.length > 0;
    if (allCompleted && !hasCalledOnComplete) {
      setHasCalledOnComplete(true);
      onComplete();
    }
  }, [completedQuestions, quiz.length, onComplete, hasCalledOnComplete, isExam]);

  return (
    <div className="h-full p-4 overflow-y-auto">
      <div className="h-full flex flex-col">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white mb-2">Quiz</h3>
          <p className="text-sm text-gray-400">
            {isExam
              ? `${Object.keys(selectedOptions).length}/${quiz.length} preguntas respondidas`
              : `${completedQuestions.size}/${quiz.length} preguntas completadas`}
          </p>
        </div>

        <div className="space-y-4 flex-1">
          {quiz.map((question) => {
            const isSubmitted = submittedQuestions[question.id];
            const selectedOptionId = selectedOptions[question.id];
            const isCompleted = completedQuestions.has(question.id);
            const selectedOption = question.options.find(opt => opt.id === selectedOptionId);
            const isCorrect = selectedOption?.correct ?? false;

            return (
              <div
                key={question.id}
                className={`p-4 border rounded ${
                  isCompleted ? 'border-green-600 bg-green-900/10' : 'border-slate-700'
                }`}
              >
                <p className="text-gray-300 mb-3 font-medium">{question.question}</p>

                <div className="space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center gap-2 text-gray-300 cursor-pointer ${
                        isSubmitted && option.correct ? 'text-green-400 font-medium' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.id}
                        disabled={isSubmitted}
                        checked={selectedOptionId === option.id}
                        onChange={() => handleOptionSelect(question.id, option.id)}
                        className="text-blue-500"
                      />
                      {option.text}
                    </label>
                  ))}
                </div>

                {!isSubmitted && !isExam && (
                  <button
                    onClick={() => handleVerify(question.id)}
                    disabled={!selectedOptionId}
                    className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
                  >
                    Verificar
                  </button>
                )}

                {!isExam && isSubmitted && (
                  <div className={`mt-3 p-3 rounded ${
                    isCorrect ? 'bg-green-900/30 border border-green-600' : 'bg-red-900/30 border border-red-600'
                  }`}>
                    {isCorrect ? (
                      <>
                        <p className="text-green-400 font-semibold mb-1">¡Correcto!</p>
                        {question.explanation && (
                          <p className="text-gray-300 text-sm">{question.explanation}</p>
                        )}
                      </>
                    ) : (
                      <>
                        <p className="text-red-400 font-semibold mb-1">Incorrecto. Intenta de nuevo.</p>
                        {question.explanation && (
                          <p className="text-gray-300 text-sm mb-2">{question.explanation}</p>
                        )}
                        <button
                          onClick={() => handleRetry(question.id)}
                          className="px-3 py-1 bg-slate-600 text-white rounded hover:bg-slate-700 transition-colors text-sm"
                        >
                          Reintentar
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
