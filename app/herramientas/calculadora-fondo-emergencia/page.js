import ToolPageLayout from '@/components/tools/ToolPageLayout';
import EmergencyFundTool from '@/components/tools/EmergencyFundTool';
import Link from 'next/link';

export const metadata = {
  title: 'Calculadora de Fondo de Emergencia',
  description:
    'Calcula cuántos meses y cuánto dinero necesitas en tu fondo de emergencia según tus gastos fijos esenciales y tu estabilidad laboral.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/calculadora-fondo-emergencia',
  },
  openGraph: {
    title: 'Calculadora de Fondo de Emergencia | AldiaDeTodo',
    description: 'Define tu colchón de seguridad financiera y calcula en cuántos meses lo completarás.',
    url: 'https://aldiadetodo.com/herramientas/calculadora-fondo-emergencia',
    type: 'website',
  },
};

export default function CalculadoraFondoEmergenciaPage() {
  return (
    <ToolPageLayout
      title="Calculadora de Fondo de Emergencia"
      subtitle="Determina el tamaño exacto de tu colchón financiero según tus gastos mensuales indispensables y estima el tiempo para completarlo."
      category="Finanzas"
      slug="calculadora-fondo-emergencia"
      relatedGuideSlug="planificacion-financiera-asimetrica"
      relatedGuideLabel="Guía de Planificación Financiera y Resiliencia"
      guideContent={
        <>
          <h2>¿Por qué el fondo de emergencia se calcula sobre gastos esenciales y no sobre el sueldo?</h2>
          <p>
            El objetivo del fondo de emergencia no es mantener tus gastos de ocio o viajes durante una crisis, sino garantizar que puedas cubrir vivienda, comida, servicios básicos, transporte, salud y compromisos mínimos mientras recuperas ingresos o resuelves un imprevisto grave.
          </p>

          <h2>¿Cuántos meses de cobertura deberías tener?</h2>
          <ul>
            <li><strong>3 a 4 meses:</strong> Personas sin dependientes con empleo estable y múltiples fuentes de apoyo.</li>
            <li><strong>6 meses:</strong> El estándar recomendado para la mayoría de hogares.</li>
            <li><strong>9 a 12 meses:</strong> Freelancers, emprendedores con ingresos variables o hogares que dependen de un único ingreso.</li>
          </ul>

          <h2>Dónde guardar tu fondo de emergencia</h2>
          <p>
            Este dinero debe cumplir dos reglas: <strong>liquidez inmediata</strong> (disponible en 24–48 horas sin penalizaciones) y <strong>bajo riesgo</strong>. Por eso no conviene tenerlo en acciones volátiles ni criptomonedas, sino en cuentas remuneradas, depósitos a la vista o instrumentos monetarios muy líquidos.
          </p>
          <p>
            Complementa este cálculo revisando tu <Link href="/herramientas/calculadora-50-30-20">presupuesto mensual 50/30/20</Link> y nuestra guía sobre <Link href="/guias/psicologia-dinero">psicología del dinero</Link>.
          </p>
        </>
      }
    >
      <EmergencyFundTool />
    </ToolPageLayout>
  );
}
