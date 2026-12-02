import ToolPageLayout from '@/components/tools/ToolPageLayout';
import PomodoroTool from '@/components/tools/PomodoroTool';
import Link from 'next/link';

export const metadata = {
  title: 'Temporizador Pomodoro y Bloques de Enfoque',
  description:
    'Temporizador Pomodoro (25/5 min) y bloques Deep Work (50/15 min) con alarma sonora y lista de tareas guardada localmente en tu navegador.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/temporizador-pomodoro',
  },
  openGraph: {
    title: 'Temporizador Pomodoro y Bloques de Enfoque | AldiaDeTodo',
    description: 'Mejora tu concentración sin distracciones con intervalos cronometrados.',
    url: 'https://aldiadetodo.com/herramientas/temporizador-pomodoro',
    type: 'website',
  },
};

export default function TemporizadorPomodoroPage() {
  return (
    <ToolPageLayout
      title="Temporizador Pomodoro y Bloques de Enfoque"
      subtitle="Alterna bloques cronometrados de trabajo profundo con descansos reales para avanzar sin agotamiento mental."
      category="Productividad"
      slug="temporizador-pomodoro"
      relatedGuideSlug="gestion-tiempo-avanzada"
      relatedGuideLabel="Guía de Gestión del Tiempo y Enfoque Profundo"
      guideContent={
        <>
          <h2>Cómo elegir entre Pomodoro (25 min) y Deep Work (50 min)</h2>
          <p>
            La técnica Pomodoro clásica —desarrollada por Francesco Cirillo— utiliza intervalos de <strong>25 minutos de trabajo</strong> seguidos de <strong>5 minutos de descanso</strong>. Es ideal cuando te cuesta empezar una tarea difícil, tienes muchas interrupciones o realizas trabajo operativo.
          </p>
          <p>
            Cuando ya estás inmerso en programación, escritura técnica o análisis complejo, 25 minutos pueden interrumpir tu estado de flujo. En esos casos, el modo <strong>Deep Work (50 minutos)</strong> con pausa de 15 minutos te permite profundizar sin fragmentar la atención.
          </p>

          <h2>Reglas para que la sesión funcione de verdad</h2>
          <ul>
            <li><strong>Una sola tarea por bloque:</strong> Anótala en la lista antes de pulsar Iniciar.</li>
            <li><strong>Cero notificaciones durante la cuenta regresiva:</strong> Silencia el teléfono y cierra pestañas de correo o redes sociales.</li>
            <li><strong>Descansa fuera de la pantalla:</strong> En los 5 minutos de pausa, levántate, hidrátate y descansa la vista lejos del monitor.</li>
          </ul>
          <p>
            Combina esta herramienta con nuestra guía de <Link href="/guias/minimalismo-digital">minimalismo digital</Link> y el artículo sobre <Link href="/articulos/deep-work-concentracion-extrema">concentración extrema (Deep Work)</Link>.
          </p>
        </>
      }
    >
      <PomodoroTool />
    </ToolPageLayout>
  );
}
