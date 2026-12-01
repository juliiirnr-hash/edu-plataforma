import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import QuizComponent from '@/components/quiz/QuizComponent';
import CompletionScreen from '@/components/exam/CompletionScreen';
import { loadCourse } from '@/services/contentService';
import { saveExamAttempt, markCourseCompleted, getProgress, saveFinalExamAttempt } from '@/services/progressService';
import { gradeExam, type ExamGrade } from '@/services/examService';
import type { ExamBlock } from '@/schemas';

type Phase = 'loading' | 'answering' | 'grading' | 'result' | 'error' | 'blocked' | 'completed';

export default function ExamPage() {
  const { id: courseId = '', examId = '' } = useParams();
  const [block, setBlock] = useState<ExamBlock | null>(null);
  const [phase, setPhase] = useState<Phase>('loading');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [sqlAnswers, setSqlAnswers] = useState<Record<string, string>>({});
  const [grade, setGrade] = useState<ExamGrade | null>(null);
  const [courseTitle, setCourseTitle] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    setPhase('loading');
    loadCourse(courseId)
      .then((course) => {
        if (cancelled) return;
        setCourseTitle(course.title);

        // Verificar si todas las unidades están completadas (solo para examen final)
        if (examId === 'final') {
          const progress = getProgress(courseId);
          const allComplete = progress.completedUnits.length === course.units.length;
          if (!allComplete) {
            setPhase('blocked');
            return;
          }
        }

        const found = resolveExamBlock(course.exams, examId);
        if (!found) {
          setPhase('error');
          return;
        }
        setBlock(found);
        setPhase('answering');
      })
      .catch(() => {
        if (!cancelled) setPhase('error');
      });
    return () => {
      cancelled = true;
    };
  }, [courseId, examId]);

  if (phase === 'loading') {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        <p>Cargando examen…</p>
      </div>
    );
  }

  if (phase === 'error' || !block) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400 p-6">
        <div>
          <p className="font-semibold text-white mb-2">No se pudo cargar el examen</p>
          <p className="text-sm">Verificá que el examen exista e intentá nuevamente.</p>
        </div>
      </div>
    );
  }

  if (phase === 'blocked') {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400 p-6">
        <div className="text-center">
          <p className="font-semibold text-white mb-2 text-xl">Examen final bloqueado</p>
          <p className="text-sm mb-4">Debes completar todas las unidades del curso antes de rendir el examen final.</p>
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'completed' && grade) {
    return <CompletionScreen courseTitle={courseTitle} score={grade.score} />;
  }

  const handleSubmit = async () => {
    setPhase('grading');
    const result = await gradeExam(block, { quiz: quizAnswers, sql: sqlAnswers });

    // Guardar intento según tipo de examen
    if (examId === 'final') {
      saveFinalExamAttempt(courseId, { score: result.score, passed: result.passed });
    } else {
      saveExamAttempt(courseId, examId, { score: result.score, passed: result.passed });
    }

    // Si es examen final y se aprobó, marcar curso como completado
    if (examId === 'final' && result.passed) {
      markCourseCompleted(courseId);
      setGrade(result);
      setPhase('completed');
    } else {
      setGrade(result);
      setPhase('result');
    }
  };

  const handleRetry = () => {
    setQuizAnswers({});
    setSqlAnswers({});
    setGrade(null);
    setPhase('answering');
  };

  if (phase === 'result' && grade) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">
            {grade.passed ? '¡Aprobado!' : 'No aprobado'}
          </h1>
          <p className="text-xl mb-2">Puntaje: {grade.score}%</p>
          <p className="text-gray-400 mb-6">
            Necesitabas {block.passingScore}% para aprobar.
          </p>
          <ul className="space-y-2 mb-6">
            {grade.details.map((d) => (
              <li key={d.questionId} className={d.correct ? 'text-green-400' : 'text-red-400'}>
                {d.correct ? '✓' : '✗'} {d.questionId}
              </li>
            ))}
          </ul>
          {!grade.passed && (
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Reintentar
            </button>
          )}
        </div>
      </div>
    );
  }

  const quizQuestions = block.questions.filter((q) => q.type === 'quiz');
  const labQuestions = block.questions.filter((q) => q.type === 'laboratorio');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          {examId === 'final' ? 'Examen final' : 'Examen parcial'}
        </h1>

        {quizQuestions.length > 0 && (
          <QuizComponent
            quiz={quizQuestions}
            onComplete={() => {}}
            mode="exam"
            onChange={(questionId, optionId) =>
              setQuizAnswers((prev) => ({ ...prev, [questionId]: optionId }))
            }
          />
        )}

        {labQuestions.map((q) => (
          <div key={q.id} className="p-4 border border-slate-700 rounded mb-4">
            <p className="text-gray-300 mb-3 font-medium">{q.question}</p>
            <textarea
              value={sqlAnswers[q.id] ?? ''}
              onChange={(e) => setSqlAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              rows={4}
              placeholder="Escribí tu consulta SQL…"
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded text-slate-100 font-mono text-sm"
            />
          </div>
        ))}

        <button
          onClick={handleSubmit}
          disabled={phase === 'grading'}
          className="mt-4 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-slate-600 transition-colors"
        >
          {phase === 'grading' ? 'Corrigiendo…' : 'Enviar examen'}
        </button>
      </div>
    </div>
  );
}

export function resolveExamBlock(
  exams: { partial: ExamBlock[]; final: ExamBlock },
  examId: string
): ExamBlock | null {
  if (examId === 'final') return exams.final;
  const match = examId.match(/^partial-(\d+)$/);
  if (match) {
    const idx = Number(match[1]) - 1;
    return exams.partial[idx] ?? null;
  }
  return null;
}
