import { useNavigate } from 'react-router-dom';

interface CompletionScreenProps {
  courseTitle: string;
  score: number;
}

export default function CompletionScreen({ courseTitle, score }: CompletionScreenProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        {/* Badge de certificación */}
        <div className="mb-8 inline-block">
          <div className="bg-gradient-to-br from-yellow-400 to-amber-600 text-slate-900 px-8 py-4 rounded-full font-bold text-2xl shadow-lg">
            🎓 Certificado de Completitud
          </div>
        </div>

        {/* Mensaje de felicitación */}
        <h1 className="text-4xl font-bold mb-4 text-white">
          ¡Felicitaciones!
        </h1>
        <p className="text-xl text-gray-300 mb-2">
          Has completado el curso: <span className="text-white font-semibold">{courseTitle}</span>
        </p>
        <p className="text-lg text-gray-400 mb-8">
          Puntaje final: <span className="text-green-400 font-bold">{score}%</span>
        </p>

        {/* Botón volver al catálogo */}
        <button
          onClick={() => navigate('/courses')}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
        >
          Volver al catálogo de cursos
        </button>
      </div>
    </div>
  );
}
