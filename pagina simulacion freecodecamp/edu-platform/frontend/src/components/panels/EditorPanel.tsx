import QuizComponent from '@/components/quiz/QuizComponent';
import type { QuizItem } from '@/schemas/course.schema';

interface EditorPanelProps {
  lessonType?: 'laboratorio' | 'teorico-quiz';
  quiz?: QuizItem[];
  onComplete?: () => void;
}

export default function EditorPanel({ lessonType = 'laboratorio', quiz = [], onComplete }: EditorPanelProps) {
  if (lessonType === 'laboratorio') {
    return (
      <div className="h-full p-4">
        <div className="h-full flex items-center justify-center text-gray-400 border border-slate-700 rounded">
          <p>Editor SQL (Monaco se implementará en Fase 3)</p>
        </div>
      </div>
    );
  }

  return <QuizComponent quiz={quiz} onComplete={onComplete || (() => {})} />;
}
