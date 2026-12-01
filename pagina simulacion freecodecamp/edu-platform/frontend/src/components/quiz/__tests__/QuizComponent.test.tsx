import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import QuizComponent from '../QuizComponent';
import type { QuizItem } from '@/schemas/course.schema';

const mockQuiz: QuizItem[] = [
  {
    type: 'quiz',
    id: 'q1',
    question: '¿Qué es una base de datos?',
    options: [
      { id: 'a', text: 'Una colección organizada de datos', correct: true },
      { id: 'b', text: 'Un archivo de texto', correct: false },
      { id: 'c', text: 'Un programa', correct: false }
    ],
    explanation: 'Una base de datos es una colección organizada de datos.'
  },
  {
    type: 'quiz',
    id: 'q2',
    question: '¿Qué es SQL?',
    options: [
      { id: 'a', text: 'Un lenguaje de programación', correct: false },
      { id: 'b', text: 'Un lenguaje de consulta', correct: true }
    ],
    explanation: 'SQL es un lenguaje de consulta estructurado.'
  }
];

describe('QuizComponent', () => {
  it('renderiza todas las preguntas del quiz', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(<QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} />);
    expect(html).toContain('¿Qué es una base de datos?');
    expect(html).toContain('¿Qué es SQL?');
  });

  it('renderiza todas las opciones para cada pregunta', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(<QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} />);
    expect(html).toContain('Una colección organizada de datos');
    expect(html).toContain('Un archivo de texto');
    expect(html).toContain('Un programa');
    expect(html).toContain('Un lenguaje de programación');
    expect(html).toContain('Un lenguaje de consulta');
  });

  it('muestra el contador de progreso', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(<QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} />);
    expect(html).toContain('0/2 preguntas completadas');
  });

  it('renderiza botones de radio para cada opción', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(<QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} />);
    expect(html).toContain('type="radio"');
  });

  it('modo exam: sin botón Verificar ni feedback, con contador de respondidas', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(
      <QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} mode="exam" onChange={() => {}} />
    );
    expect(html).not.toContain('Verificar');
    expect(html).toContain('0/2 preguntas respondidas');
    expect(html).toContain('type="radio"');
  });

  it('renderiza botón Verificar', () => {
    const mockOnComplete = vi.fn();
    const html = renderToStaticMarkup(<QuizComponent quiz={mockQuiz} onComplete={mockOnComplete} />);
    expect(html).toContain('Verificar');
  });
});
