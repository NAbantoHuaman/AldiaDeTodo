import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-black text-indigo-600 font-outfit mb-4">404</h1>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Página no encontrada</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        Lo sentimos, la página que estás buscando no existe, ha sido eliminada o cambió de dirección.
      </p>
      <Link 
        href="/"
        className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
