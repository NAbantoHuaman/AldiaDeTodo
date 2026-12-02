import ToolPageLayout from '@/components/tools/ToolPageLayout';
import JsonFormatterTool from '@/components/tools/JsonFormatterTool';
import Link from 'next/link';

export const metadata = {
  title: 'Formateador y Validador JSON Online',
  description:
    'Valida, indenta a 2 o 4 espacios, ordena claves alfabéticamente y minifica archivos JSON al instante y 100% en tu navegador.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/formateador-json',
  },
  openGraph: {
    title: 'Formateador y Validador JSON Online | AldiaDeTodo',
    description: 'Formatea, depura y minifica payloads JSON de forma privada sin subir datos a servidores.',
    url: 'https://aldiadetodo.com/herramientas/formateador-json',
    type: 'website',
  },
};

export default function FormateadorJsonPage() {
  return (
    <ToolPageLayout
      title="Formateador y Validador JSON Online"
      subtitle="Inspecciona respuestas de APIs, detecta errores de sintaxis, ordena propiedades y minifica JSON directamente en tu navegador."
      category="Tecnología"
      slug="formateador-json"
      relatedGuideSlug="javascript-es2026"
      relatedGuideLabel="Guía de JavaScript Moderno y APIs Web"
      guideContent={
        <>
          <h2>Por qué validar JSON de forma local es importante</h2>
          <p>
            Cuando depuras respuestas de APIs REST, configuraciones de proyectos o tokens de prueba, pegar payloads reales en herramientas externas que los envían a un servidor remoto puede exponer datos sensibles o claves internas. Este validador utiliza el parser nativo de tu navegador (<code>JSON.parse</code> y <code>JSON.stringify</code>), de modo que el contenido nunca sale de tu dispositivo.
          </p>

          <h2>Errores de sintaxis más frecuentes en JSON</h2>
          <ul>
            <li><strong>Comas finales (trailing commas):</strong> JavaScript las permite en objetos y arrays, pero el estándar RFC 8259 de JSON las rechaza.</li>
            <li><strong>Comillas simples:</strong> Todas las claves y cadenas de texto en JSON deben usar comillas dobles (<code>&quot;clave&quot;</code>).</li>
            <li><strong>Comentarios:</strong> A diferencia de JSONC o TypeScript, el formato JSON estricto no admite comentarios con <code>//</code> ni <code>/* */</code>.</li>
          </ul>
          <p>
            Si trabajas con bases de datos documentales o APIs modernas, revisa nuestras guías sobre <Link href="/guias/arquitectura-nosql">bases de datos NoSQL</Link> y <Link href="/guias/typescript-maestro">TypeScript</Link>.
          </p>
        </>
      }
    >
      <JsonFormatterTool />
    </ToolPageLayout>
  );
}
