import { executeQuery, validateResult } from './testSuiteEngine';
import type { ExamBlock } from '@/schemas';

export interface ExamAnswers {
  quiz: Record<string, string>;
  sql: Record<string, string>;
}

export interface ExamDetail {
  questionId: string;
  correct: boolean;
}

export interface ExamGrade {
  score: number;
  passed: boolean;
  details: ExamDetail[];
}

export async function gradeExam(block: ExamBlock, answers: ExamAnswers): Promise<ExamGrade> {
  const details: ExamDetail[] = [];

  for (const question of block.questions) {
    if (question.type === 'quiz') {
      const correctOption = question.options.find((opt) => opt.correct);
      details.push({
        questionId: question.id,
        correct: correctOption !== undefined && answers.quiz[question.id] === correctOption.id,
      });
    } else {
      const userSql = answers.sql[question.id] ?? '';
      try {
        const result = await executeQuery(userSql, question.dataset);
        details.push({
          questionId: question.id,
          correct: validateResult(result.rows, question.expected).passed,
        });
      } catch {
        details.push({ questionId: question.id, correct: false });
      }
    }
  }

  const correctCount = details.filter((d) => d.correct).length;
  const score = details.length === 0 ? 0 : Math.round((correctCount / details.length) * 100);
  return { score, passed: score >= block.passingScore, details };
}
