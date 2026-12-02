import ToolPageLayout from '@/components/tools/ToolPageLayout';
import FreelanceRateTool from '@/components/tools/FreelanceRateTool';
import Link from 'next/link';

export const metadata = {
  title: 'Calculadora de Tarifa Freelance por Hora',
  description:
    'Calcula cuánto cobrar por hora o por día como trabajador independiente considerando impuestos, gastos fijos, vacaciones y horas reales facturables.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/calculadora-tarifa-freelance',
  },
  openGraph: {
    title: 'Calculadora de Tarifa Freelance por Hora | AldiaDeTodo',
    description: 'Fija tus tarifas de freelance sin perder dinero en impuestos ni tiempo administrativo.',
    url: 'https://aldiadetodo.com/herramientas/calculadora-tarifa-freelance',
    type: 'website',
  },
};

export default function CalculadoraTarifaFreelancePage() {
  return (
    <ToolPageLayout
      title="Calculadora de Tarifa Freelance por Hora"
      subtitle="Convierte tu meta de ingreso neto mensual en una tarifa por hora y por jornada realista que cubra impuestos, software y descansos."
      category="Productividad"
      slug="calculadora-tarifa-freelance"
      relatedGuideSlug="freelancing-profesional"
      relatedGuideLabel="Guía de Freelancing Profesional"
      guideContent={
        <>
          <h2>El error más caro al calcular tu tarifa independiente</h2>
          <p>
            Muchos profesionales cometen el error de dividir el sueldo mensual deseado entre 160 horas (40 horas × 4 semanas). En la práctica, un freelancer rara vez factura 40 horas cada semana: una parte importante de la jornada se dedica a buscar clientes, redactar propuestas, facturar, actualizar habilidades y cubrir días libres o bajas médicas.
          </p>

          <h2>Variables que esta calculadora incluye</h2>
          <ul>
            <li><strong>Gastos operativos:</strong> Licencias de software, internet, equipo, gestoría o espacio de coworking.</li>
            <li><strong>Impuestos y seguridad social:</strong> Porcentaje que debes apartar antes de considerar el dinero como ingreso personal disponible.</li>
            <li><strong>Semanas no laborables:</strong> Vacaciones, feriados y días de descanso que en un empleo tradicional están cubiertos por la empresa.</li>
            <li><strong>Horas facturables reales:</strong> Generalmente entre 20 y 28 horas por semana en un profesional a tiempo completo.</li>
          </ul>

          <h2>Cómo usar la tarifa resultante</h2>
          <p>
            Aunque cobres por proyecto cerrado o paquete mensual (<em>retainer</em>), conocer tu tarifa mínima por hora te evita aceptar trabajos que terminan pagando menos que un empleo convencional. Revisa también nuestra <Link href="/guias/impuestos-freelance">guía de impuestos para freelancers</Link> y la <Link href="/guias/negociacion-salarial">guía de negociación</Link>.
          </p>
        </>
      }
    >
      <FreelanceRateTool />
    </ToolPageLayout>
  );
}
