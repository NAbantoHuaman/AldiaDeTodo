import ToolPageLayout from '@/components/tools/ToolPageLayout';
import CompoundInterestTool from '@/components/tools/CompoundInterestTool';
import Link from 'next/link';

export const metadata = {
  title: 'Calculadora de Interés Compuesto',
  description:
    'Simula cómo crece tu dinero con aportes mensuales, tasa de rendimiento anual y capitalización mensual, trimestral o anual.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/calculadora-interes-compuesto',
  },
  openGraph: {
    title: 'Calculadora de Interés Compuesto | AldiaDeTodo',
    description: 'Calcula el crecimiento compuesto de tus ahorros e inversiones año por año.',
    url: 'https://aldiadetodo.com/herramientas/calculadora-interes-compuesto',
    type: 'website',
  },
};

export default function CalculadoraInteresCompuestoPage() {
  return (
    <ToolPageLayout
      title="Calculadora de Interés Compuesto"
      subtitle="Visualiza el efecto del tiempo, los aportes periódicos y la reinversión de rendimientos sobre tu capital."
      category="Finanzas"
      slug="calculadora-interes-compuesto"
      relatedGuideSlug="inversion-etfs-bolsa"
      relatedGuideLabel="Guía: Inversión en ETFs y Bolsa a Largo Plazo"
      guideContent={
        <>
          <h2>¿Qué es el interés compuesto y por qué acelera con el tiempo?</h2>
          <p>
            A diferencia del interés simple —donde los rendimientos se calculan únicamente sobre el capital inicial—, en el <strong>interés compuesto</strong> los intereses generados en cada periodo se suman al capital y comienzan a producir nuevos intereses en los periodos siguientes.
          </p>
          <p>
            Con el paso de los años, la curva deja de ser lineal y se vuelve exponencial. En plazos largos (15 a 30 años), el rendimiento acumulado suele superar ampliamente a la suma total del dinero que aportaste de tu bolsillo.
          </p>

          <h2>Cómo interpretar los resultados</h2>
          <ul>
            <li>
              <strong>Total aportado:</strong> Es el dinero que salió directamente de tus ingresos (capital inicial más todas las aportaciones mensuales).
            </li>
            <li>
              <strong>Intereses generados:</strong> Es la ganancia neta atribuible a la reinversión de rendimientos.
            </li>
            <li>
              <strong>Tasa real vs. nominal:</strong> Si esperas un retorno anual del 8% nominal y una inflación promedio del 3%, puedes probar una tasa del 5% para estimar el poder adquisitivo real en moneda de hoy.
            </li>
          </ul>

          <h2>Preguntas frecuentes</h2>
          <h3>¿Con cuánto dinero conviene empezar?</h3>
          <p>
            Antes de invertir en instrumentos con volatilidad, conviene completar primero tu <Link href="/herramientas/calculadora-fondo-emergencia">fondo de emergencia</Link>. Una vez cubierto, la constancia mensual importa más que empezar con una suma enorme: incluso aportes pequeños sostenidos durante 15 o 20 años marcan una diferencia sustancial.
          </p>
          <h3>¿Qué pasa si la rentabilidad es variable en la vida real?</h3>
          <p>
            Las bolsas y fondos indexados no rinden un 8% exacto cada año; oscilan con alzas y caídas temporales. Esta calculadora muestra una proyección promedio constante para ayudarte a planificar metas de largo plazo. Profundiza en nuestro artículo <Link href="/articulos/interes-compuesto-octava-maravilla">entendiendo el interés compuesto</Link>.
          </p>
        </>
      }
    >
      <CompoundInterestTool />
    </ToolPageLayout>
  );
}
