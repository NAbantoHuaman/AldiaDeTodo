import ToolPageLayout from '@/components/tools/ToolPageLayout';
import PasswordGeneratorTool from '@/components/tools/PasswordGeneratorTool';
import Link from 'next/link';

export const metadata = {
  title: 'Generador de Contraseñas Seguras y Entropía',
  description:
    'Genera contraseñas criptográficamente aleatorias en tu dispositivo usando Web Crypto API y calcula los bits de entropía de cualquier clave.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas/generador-contrasenas',
  },
  openGraph: {
    title: 'Generador de Contraseñas Seguras | AldiaDeTodo',
    description: 'Crea contraseñas robustas localmente con Web Crypto API sin enviar datos por red.',
    url: 'https://aldiadetodo.com/herramientas/generador-contrasenas',
    type: 'website',
  },
};

export default function GeneradorContrasenasPage() {
  return (
    <ToolPageLayout
      title="Generador de Contraseñas Seguras"
      subtitle="Crea contraseñas de alta entropía mediante crypto.getRandomValues() directamente en tu dispositivo y mide la fortaleza de tus claves."
      category="Tecnología"
      slug="generador-contrasenas"
      relatedGuideSlug="ciberseguridad-personal"
      relatedGuideLabel="Guía de Ciberseguridad Personal y Protección de Cuentas"
      guideContent={
        <>
          <h2>¿Qué hace que una contraseña sea realmente segura?</h2>
          <p>
            La seguridad de una contraseña no depende de trucos previsibles como cambiar la letra <code>a</code> por <code>@</code> o añadir el año actual al final. Lo que mide su resistencia frente a ataques de fuerza bruta es la <strong>entropía</strong> (expresada en bits), que combina la longitud total con el tamaño del conjunto de caracteres elegido al azar.
          </p>
          <ul>
            <li><strong>Menos de 40 bits:</strong> Vulnerable a ataques automatizados rápidos.</li>
            <li><strong>64 a 89 bits:</strong> Fuerte para la mayoría de servicios con bloqueo tras intentos fallidos.</li>
            <li><strong>90+ bits (16+ caracteres aleatorios):</strong> Muy robusta incluso frente a descifrado offline masivo.</li>
          </ul>

          <h2>Buenas prácticas recomendadas por NIST y OWASP</h2>
          <p>
            Usa una contraseña única para cada servicio guardada en un gestor de contraseñas confiable y activa siempre la autenticación en dos pasos (2FA) o <em>Passkeys</em> cuando estén disponibles. Amplía este tema en nuestras guías de <Link href="/guias/seguridad-desarrolladores">seguridad para desarrolladores</Link> y <Link href="/guias/privacidad-redes-sociales">privacidad en redes sociales</Link>.
          </p>
        </>
      }
    >
      <PasswordGeneratorTool />
    </ToolPageLayout>
  );
}
