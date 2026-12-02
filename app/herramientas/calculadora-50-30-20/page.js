import ToolPageLayout from '@/components/tools/ToolPageLayout';
import Budget503020Tool from '@/components/tools/Budget503020Tool';
import Link from 'next/link';

export const metadata = {
  title: 'Calculadora de Presupuesto 50/30/20',
  description:
    'Calcula al instante cómo dividir tus ingresos mensuales según la regla 50/30/20: necesidades, deseos y ahorro o inversión en tu moneda.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/calculadora-50-30-20',
  },
  openGraph: {
    title: 'Calculadora de Presupuesto 50/30/20 | AldiaDeTodo',
    description: 'Organiza tu sueldo mensual con la regla 50/30/20 y ajusta porcentajes a tu realidad.',
    url: 'https://aldiadetodo.com/herramientas/calculadora-50-30-20',
    type: 'website',
  },
};

export default function Calculadora503020Page() {
  return (
    <ToolPageLayout
      title="Calculadora de Presupuesto 50/30/20"
      subtitle="Distribuye tus ingresos mensuales netos entre gastos esenciales, estilo de vida y ahorro o inversión de forma visual e inmediata."
      category="Finanzas"
      slug="calculadora-50-30-20"
      relatedGuideSlug="como-ahorrar-dinero"
      relatedGuideLabel="Guía Práctica: Cómo Ahorrar Dinero e Invertir"
      guideContent={
        <>
          <h2>¿Cómo funciona la regla del presupuesto 50/30/20?</h2>
          <p>
            Popularizada por la profesora Elizabeth Warren en el libro <em>All Your Worth</em>, la regla 50/30/20 propone un marco sencillo para gestionar tu dinero sin necesidad de registrar cada café en una hoja de cálculo interminable. Parte de tu <strong>ingreso neto mensual</strong> (el dinero real que llega a tu cuenta después de impuestos) y lo reparte en tres bloques:
          </p>
          <ul>
            <li>
              <strong>50% para Necesidades:</strong> Todo gasto indispensable para vivir y trabajar (alquiler o hipoteca, alimentación básica, electricidad, agua, internet, transporte obligatorio, seguros y pagos mínimos de deuda).
            </li>
            <li>
              <strong>30% para Deseos y estilo de vida:</strong> Salidas, restaurantes, entretenimiento, viajes, gimnasio, suscripciones y mejoras no esenciales.
            </li>
            <li>
              <strong>20% para Ahorro, inversión o pago acelerado de deudas:</strong> Construir tu <Link href="/herramientas/calculadora-fondo-emergencia">fondo de emergencia</Link>, amortizar deudas caras o invertir a largo plazo.
            </li>
          </ul>

          <h2>¿Qué hacer si tus necesidades superan el 50%?</h2>
          <p>
            En ciudades con alquileres altos o sueldos ajustados, es frecuente que los gastos fijos ocupen el 60% o 65% del ingreso. En ese caso, puedes usar los deslizadores de la calculadora para adaptar la fórmula a una proporción realista —por ejemplo <strong>60/25/15</strong> o <strong>65/20/15</strong>— mientras trabajas en reducir costos estructurales o aumentar ingresos.
          </p>

          <h2>Preguntas frecuentes</h2>
          <h3>¿Debo usar el sueldo bruto o el sueldo neto?</h3>
          <p>
            Siempre el <strong>sueldo neto</strong>, es decir, lo que efectivamente recibes en tu cuenta bancaria. Si eres trabajador independiente, descuenta primero la reserva mensual para impuestos usando nuestra <Link href="/herramientas/calculadora-tarifa-freelance">calculadora freelance</Link>.
          </p>
          <h3>¿El pago de deudas va en el 50% o en el 20%?</h3>
          <p>
            La cuota mínima obligatoria pertenece al 50% de necesidades porque no pagarla genera mora o recargos. Cualquier abono extra para salir antes de deuda se contabiliza dentro del 20% de libertad financiera. Puedes leer más en nuestro artículo sobre <Link href="/articulos/regla-50-30-20-presupuesto-simple">cómo aplicar la regla 50/30/20 paso a paso</Link>.
          </p>
        </>
      }
    >
      <Budget503020Tool />
    </ToolPageLayout>
  );
}
