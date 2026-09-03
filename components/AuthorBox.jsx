import { ShieldCheck, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const AuthorBox = ({ 
  datePublished = "2026",
  dateReviewed = "Mayo 2026"
}) => {
  return (
    <div className="not-prose bg-gradient-to-br from-slate-50 via-white to-slate-50/60 rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-sm mt-16 transition-all">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Modern Monogram Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center shadow-lg ring-4 ring-white">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-outfit">
              NA
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center" title="Autor Verificado">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
          </div>
        </div>

        {/* Author Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1.5">
            <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight font-outfit">
              Néstor Abanto Huamán
            </h4>
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700">
              <ShieldCheck className="w-3 h-3" /> Autor
            </span>
          </div>
          
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Fundador & Creador de Contenido
          </p>
          
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Fundador de AldiaDeTodo. Investigo, contrasto fuentes y sintetizo temas de tecnología, bienestar, finanzas personales y productividad para convertirlos en guías claras, prácticas y fáciles de aplicar en el día a día.
          </p>
          
          {/* Metadata & Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/70">
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                Publicado: {datePublished}
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-slate-400" />
                Revisado: {dateReviewed}
              </span>
            </div>
            
            <Link 
              href="/acerca" 
              className="text-xs font-black text-indigo-600 uppercase tracking-wider hover:underline flex items-center gap-1 no-underline"
            >
              Conoce más sobre este proyecto →
            </Link>
          </div>
        </div>
      </div>
      
      {/* Disclaimer */}
      <div className="mt-6 pt-4 border-t border-slate-200/50">
        <p className="text-[11px] text-slate-400 leading-relaxed italic m-0">
          Esta guía ha sido elaborada con fines informativos y educativos tras contrastar fuentes especializadas. 
          No sustituye el criterio ni el asesoramiento de un profesional certificado en la materia correspondiente.
        </p>
      </div>
    </div>
  );
};

export default AuthorBox;
