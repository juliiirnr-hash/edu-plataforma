import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadCourse } from '@/services/contentService';
import { getProgress } from '@/services/progressService';

export default function UnitView() {
  const { id: courseId = '', unitId = '' } = useParams();
  const navigate = useNavigate();
  const [showFinalExamButton, setShowFinalExamButton] = useState(false);

  useEffect(() => {
    loadCourse(courseId)
      .then((loadedCourse) => {
        // Verificar si estamos en la última unidad y todas están completadas
        const lastUnitIndex = loadedCourse.units.length - 1;
        const currentUnitIndex = loadedCourse.units.findIndex((u) => u.id === unitId);

        if (currentUnitIndex === lastUnitIndex) {
          const progress = getProgress(courseId);
          const allComplete = progress.completedUnits.length === loadedCourse.units.length;
          setShowFinalExamButton(allComplete);
        }
      })
      .catch(console.error);
  }, [courseId, unitId]);

  const handleFinalExam = () => {
    navigate(`/course/${courseId}/exam/final`);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Vista de Unidad</h1>
      <p className="text-gray-400">Contenido de la unidad</p>

      {showFinalExamButton && (
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-2">¡Has completado todas las unidades!</h2>
          <p className="text-blue-100 mb-4">Estás listo para rendir el examen final.</p>
          <button
            onClick={handleFinalExam}
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Rendir examen final
          </button>
        </div>
      )}
    </div>
  );
}
