import Link from 'next/link';
import Image from 'next/image';
import {
  Binary, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Cpu
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import MistakeCard from '@/components/guias/MistakeCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Machine Learning con Python desde Cero: Scikit-Learn, Datos y Modelos (2026)",
  description: "Aprende Machine Learning desde cero en 15 capítulos: entorno Python, NumPy, Pandas, limpieza de datos, Data Leakage, regresión, clasificación, métricas, Random Forest, XGBoost, K-Means, PyTorch y 6 proyectos reales.",
  openGraph: {
    title: "Machine Learning con Python desde Cero: Scikit-Learn, Datos y Modelos (2026)",
    description: "Curso práctico en 4 niveles para preparar datos, entrenar modelos fiables con Scikit-Learn y PyTorch, evaluar métricas y llevarlos a producción.",
    url: "https://aldiadetodo.com/guias/machine-learning-python",
    type: "article",
    images: [{ url: '/images/guias/ml.png' }]
  },
  alternates: { canonical: '/guias/machine-learning-python' },
};

const chapters = [
  { id: "01", label: "¿Qué es Machine Learning? Supervisado, no supervisado y refuerzo", href: "#que-es-ml" },
  { id: "02", label: "Entorno Python para ML: venv, NumPy, Pandas y Scikit-Learn", href: "#entorno-ml" },
  { id: "03", label: "NumPy desde cero: vectores, matrices y vectorización rápida", href: "#numpy-vectores" },
  { id: "04", label: "Pandas práctico: cargar CSVs, filtrar y análisis exploratorio (EDA)", href: "#pandas-eda" },
  { id: "05", label: "Limpieza real: valores nulos, duplicados, outliers y encoding", href: "#limpieza-datos" },
  { id: "06", label: "División Train / Validation / Test y prevención de Data Leakage", href: "#train-test-leakage" },
  { id: "07", label: "Regresión Lineal y métricas continuas (MAE, RMSE y R²)", href: "#regresion-metricas" },
  { id: "08", label: "Clasificación: Regresión Logística y Árboles de Decisión", href: "#clasificacion-arboles" },
  { id: "09", label: "Matriz de confusión, Precision, Recall, F1 y ROC-AUC", href: "#metricas-clasificacion" },
  { id: "10", label: "Random Forest, Gradient Boosting y Pipelines de Scikit-Learn", href: "#ensembles-pipelines" },
  { id: "11", label: "Overfitting, Underfitting, Validación Cruzada y GridSearchCV", href: "#overfitting-cv" },
  { id: "12", label: "Aprendizaje no supervisado: Clustering K-Means y reducción PCA", href: "#no-supervisado" },
  { id: "13", label: "Introducción práctica a Redes Neuronales con PyTorch", href: "#pytorch-intro" },
  { id: "14", label: "Exportar modelos (joblib/ONNX), API con FastAPI y data drift", href: "#despliegue-drift" },
  { id: "15", label: "Ecosistema ML aplicado: Scikit-Learn, PyTorch, Hugging Face y MLflow", href: "#ecosistema-ml" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Datos y Base Matemática Práctica",
    subtitle: "Entorno, NumPy vectorizado, Pandas EDA y limpieza real de datasets",
    chapters: [
      { id: "ml-01", num: "01", label: "Tipos de Machine Learning", href: "#que-es-ml" },
      { id: "ml-02", num: "02", label: "Entorno Python ML", href: "#entorno-ml" },
      { id: "ml-03", num: "03", label: "NumPy y vectorización", href: "#numpy-vectores" },
      { id: "ml-04", num: "04", label: "Pandas y EDA", href: "#pandas-eda" },
      { id: "ml-05", num: "05", label: "Limpieza y encoding", href: "#limpieza-datos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Modelado Clásico con Scikit-Learn",
    subtitle: "Split limpio, regresión, clasificación, métricas reales y Pipelines",
    chapters: [
      { id: "ml-06", num: "06", label: "Split y Data Leakage", href: "#train-test-leakage" },
      { id: "ml-07", num: "07", label: "Regresión y MAE/RMSE", href: "#regresion-metricas" },
      { id: "ml-08", num: "08", label: "Logística y Árboles", href: "#clasificacion-arboles" },
      { id: "ml-09", num: "09", label: "Precision, Recall y F1", href: "#metricas-clasificacion" },
      { id: "ml-10", num: "10", label: "Ensembles y Pipelines", href: "#ensembles-pipelines" },
    ],
  },
  {
    levelNumber: 3,
    title: "Evaluación Profunda y Producción",
    subtitle: "Overfitting, K-Means, PyTorch básico y servir modelos en FastAPI",
    chapters: [
      { id: "ml-11", num: "11", label: "Overfitting y GridSearch", href: "#overfitting-cv" },
      { id: "ml-12", num: "12", label: "K-Means y PCA", href: "#no-supervisado" },
      { id: "ml-13", num: "13", label: "Redes con PyTorch", href: "#pytorch-intro" },
      { id: "ml-14", num: "14", label: "Exportar y Data Drift", href: "#despliegue-drift" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema ML Profesional",
    subtitle: "Librerías clave y mapa para tus proyectos de ciencia de datos",
    chapters: [
      { id: "ml-15", num: "15", label: "Ecosistema ML", href: "#ecosistema-ml" },
    ],
  },
];

const glossaryTerms = [
  { term: "Feature (Característica)", definition: "Variable de entrada (columna X) que el modelo utiliza como señal para hacer una predicción.", example: "metros_cuadrados, habitaciones" },
  { term: "Target (Etiqueta)", definition: "Variable objetivo (columna y) que queremos predecir en aprendizaje supervisado.", example: "precio_vivienda o es_fraude" },
  { term: "Data Leakage", definition: "Fuga de información del conjunto de prueba hacia el entrenamiento que infla falsamente las métricas.", example: "Ajustar StandardScaler antes de train_test_split" },
  { term: "One-Hot Encoding", definition: "Convertir categorías de texto (ej. ciudad) en columnas binarias 0/1 sin inventar un orden numérico falso.", example: "OneHotEncoder(handle_unknown='ignore')" },
  { term: "Train / Test Split", definition: "Separar el dataset antes de modelar para medir qué tan bien generaliza el modelo con datos nunca vistos.", example: "train_test_split(X, y, test_size=0.2)" },
  { term: "Overfitting", definition: "Sobreajuste: el modelo memoriza el ruido del entrenamiento (99 % acierto) pero falla con clientes nuevos (62 %).", example: "Árbol sin max_depth limitado" },
  { term: "Underfitting", definition: "Subajuste: modelo demasiado simple que no captura ni la tendencia básica de los datos.", example: "Regresión lineal sobre curva cuadrática" },
  { term: "MAE / RMSE", definition: "Métricas de error en regresión en las mismas unidades del objetivo (RMSE penaliza más errores grandes).", example: "mean_absolute_error(y_test, pred)" },
  { term: "Precision vs Recall", definition: "Precision mide cuántos positivos predichos fueron reales; Recall mide qué porcentaje de positivos reales detectaste.", example: "En cáncer o fraude importa mucho el Recall" },
  { term: "F1-Score", definition: "Media armónica entre Precision y Recall, ideal cuando las clases están muy desbalanceadas.", example: "f1_score(y_test, pred)" },
  { term: "Pipeline (Scikit-Learn)", definition: "Cadena reproducible que agrupa transformadores (imputación, escalado) y estimador para evitar Data Leakage.", example: "Pipeline([('scaler', StandardScaler()), ('clf', ...)])" },
  { term: "Random Forest", definition: "Conjunto (ensemble) de cientos de árboles de decisión independientes que promedian o votan sus predicciones.", example: "RandomForestClassifier(n_estimators=200)" },
  { term: "Gradient Boosting", definition: "Técnica secuencial donde cada árbol nuevo corrige los errores residuales del anterior (XGBoost, LightGBM).", example: "HistGradientBoostingClassifier()" },
  { term: "Validación Cruzada (K-Fold)", definition: "Dividir el entrenamiento en K pliegues y evaluar K veces para medir estabilidad sin tocar el test final.", example: "cross_val_score(pipe, X_train, y_train, cv=5)" },
  { term: "K-Means", definition: "Algoritmo no supervisado que agrupa puntos en K segmentos parecidos sin tener etiquetas previas.", example: "KMeans(n_clusters=4)" },
  { term: "Tensor (PyTorch)", definition: "Estructura numérica multidimensional similar a un array de NumPy capaz de correr en GPU y calcular gradientes.", example: "torch.tensor([[1.0, 2.0]])" },
  { term: "Backpropagation", definition: "Algoritmo que calcula cómo ajustar cada peso de una red neuronal para reducir la función de pérdida.", example: "loss.backward(); optimizer.step()" },
  { term: "Data Drift", definition: "Degradación progresiva de un modelo cuando los datos reales del mundo cambian respecto a los del entrenamiento.", example: "Monitorear distribución semanal de entradas" },
];

const faqs = [
  {
    q: "¿Necesito una tarjeta gráfica (GPU) cara para empezar en Machine Learning?",
    a: "Para el 80 % de los problemas tabulares (ventas, abandono de clientes, scoring, detección de fraude con CSVs) basta una laptop normal con Scikit-Learn, XGBoost o LightGBM en CPU. Solo necesitas GPU cuando entrenas redes profundas de visión o lenguaje desde cero."
  },
  {
    q: "¿Por qué conviene dominar Scikit-Learn antes de saltar a PyTorch o Deep Learning?",
    a: "Porque en datos tabulares de negocio los modelos basados en árboles (Random Forest, Gradient Boosting) suelen ganar en precisión a redes neuronales complejas, entrenan en segundos y son mucho más fáciles de interpretar y depurar."
  },
  {
    q: "¿Cuál es la diferencia práctica entre MAE y RMSE?",
    a: "MAE promedia los errores absolutos por igual; si un error fue de 10 y otro de 0, el promedio es 5. RMSE eleva los errores al cuadrado antes de promediarlos, por lo que castiga muchísimo los errores extremos o valores atípicos."
  },
  {
    q: "¿Por qué el accuracy (exactitud) engaña en datasets desbalanceados?",
    a: "Si solo el 1 % de las transacciones son fraude, un modelo inútil que responda siempre 'no es fraude' logra 99 % de accuracy sin atrapar a un solo estafador. Ahí necesitas Precision, Recall, F1 y PR-AUC."
  },
  {
    q: "¿Por qué hay que ajustar StandardScaler dentro de un Pipeline y nunca sobre todo el CSV?",
    a: "Porque si calculas la media y desviación estándar incluyendo el conjunto de test, estás filtrando estadísticas del futuro (Data Leakage). Dentro de un Pipeline, fit() toca únicamente el pliegue de entrenamiento."
  },
  {
    q: "¿Cómo guardo un modelo entrenado para usarlo después sin reentrenar?",
    a: "Usa joblib.dump(pipeline, 'modelo.joblib') para guardar tanto el preprocesador como el modelo en un solo archivo, y joblib.load() al arrancar tu API FastAPI."
  },
  {
    q: "¿Cuándo usar K-Means en lugar de clasificación?",
    a: "Cuando no tienes columna etiqueta previa (target) y quieres descubrir segmentos naturales, por ejemplo agrupar clientes según frecuencia de compra y gasto medio."
  },
  {
    q: "¿Cada cuánto tiempo se reentrena un modelo en producción?",
    a: "Depende de qué tan rápido cambie tu negocio (Data Drift). Si predices demanda semanal o fraude digital, evalúa tus métricas reales cada mes o semana y reentrena cuando baje el desempeño frente a etiquetas nuevas."
  }
];

export default function GuiaMachineLearningCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Machine Learning con Python desde Cero: Scikit-Learn, Datos y Modelos (2026)',
    description: 'Curso progresivo en 15 capítulos sobre NumPy, Pandas, limpieza de datos, regresión, clasificación, métricas, Pipelines, PyTorch básico y 6 proyectos aplicados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-03',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/machine-learning-python',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-20 md:py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 -rotate-3 border-4 border-white">
              <Binary className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Machine Learning con Python desde Cero: <span className="text-orange-600">Datos y Modelos</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende aprendizaje automático sin fórmulas intimidantes: 15 capítulos paso a paso con NumPy, Pandas, Scikit-Learn, validación sin Data Leakage, PyTorch básico y 6 proyectos reales listos para tu portafolio.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Cpu className="w-4 h-4 text-orange-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-orange-600" /> Scikit-Learn + PyTorch</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-orange-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Machine Learning con Python desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/ml.png" alt="Guía completa de Machine Learning con Python y Scikit-Learn" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            En programación clásica tú escribes las reglas (`if ingreso &gt; 3000`); en Machine Learning entregas ejemplos históricos de entradas y resultados para que el algoritmo descubra automáticamente la regla matemática que mejor predice casos nuevos.
          </p>

          <GuideProgressIndex guideSlug="machine-learning-python" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Datos y Base Matemática Práctica</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: tipos de aprendizaje, NumPy vectorizado, Pandas y limpieza real.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-ml" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Binary className="w-8 h-8 text-orange-600 shrink-0" /> 1. ¿Qué es Machine Learning? Supervisado, no supervisado y refuerzo
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de importar librerías, necesitas identificar qué tipo de problema tienes delante porque cada familia de algoritmos resuelve preguntas distintas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Paradigma</th>
                  <th className="px-4 py-3 font-bold">¿Tiene etiqueta y?</th>
                  <th className="px-4 py-3 font-bold">Ejemplos cotidianos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Supervisado — Regresión</td>
                  <td className="px-4 py-3 text-slate-700">Sí (número continuo)</td>
                  <td className="px-4 py-3 text-slate-600">Predecir precio de casa o demanda semanal</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Supervisado — Clasificación</td>
                  <td className="px-4 py-3 text-slate-700">Sí (categoría)</td>
                  <td className="px-4 py-3 text-slate-600">Spam vs no spam, detección de fraude</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">No supervisado</td>
                  <td className="px-4 py-3 text-slate-700">No</td>
                  <td className="px-4 py-3 text-slate-600">Segmentar clientes (K-Means) o detectar anomalías</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# En todo problema supervisado hay entradas X (matriz 2D) y objetivo y (vector 1D)
X = [[45, 1], [80, 3], [120, 4]]  # [metros_cuadrados, habitaciones]
y = [95000, 175000, 260000]       # precio en dólares
print("Muestras:", len(X), "Características por muestra:", len(X[0]))`}
            language="python"
            title="matriz_x_vector_y.py"
            output="Muestras: 3 Características por muestra: 2"
          />
          <MistakeCard
            title="Usar Machine Learning complejo para un problema que se resuelve con 3 reglas if/else"
            language="python"
            wrongCode={`# Entrenar una red neuronal para validar si una edad es mayor de 18`}
            errorText="Añade latencia, mantenimiento y posibles errores donde una regla determinista es exacta."
            fixedCode={`es_mayor = edad >= 18`}
            explanation="Usa Machine Learning cuando las reglas exactas son imposibles o cambian con demasiadas variables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Clasifica cada problema en Regresión, Clasificación o No Supervisado: (a) predecir temperatura de mañana, (b) aprobar o rechazar crédito, (c) agrupar artículos similares."
            ]}
            solutionCode={`# (a) Temperatura -> Regresión (número continuo)
# (b) Aprobar crédito -> Clasificación binaria (0/1)
# (c) Agrupar artículos -> No Supervisado (Clustering)`}
            language="python"
            solutionExplanation="Definir bien la salida (número vs categoría vs grupos) dicta qué algoritmos y métricas usarás."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-01" accentColor="orange" objective="Distingues regresión, clasificación y aprendizaje no supervisado." />

          {/* CAP 2 */}
          <h2 id="entorno-ml" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 2. Entorno Python para ML: venv, NumPy, Pandas y Scikit-Learn
          </h2>
          <p>
            <strong>Introducción:</strong> Aísla siempre tus librerías científicas dentro de un entorno virtual para evitar conflictos entre versiones de proyectos. Cuatro librerías cubren el 90 % del flujo tabular: <code>numpy</code>, <code>pandas</code>, <code>scikit-learn</code> y <code>joblib</code>.
          </p>
          <CodeBlock
            code={`python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install numpy pandas scikit-learn joblib`}
            language="bash"
            title="instalar_entorno_ml.sh"
            output="Successfully installed numpy pandas scikit-learn joblib"
          />
          <CodeBlock
            code={`import numpy as np
import pandas as pd
import sklearn
print(np.__version__, pd.__version__, sklearn.__version__)`}
            language="python"
            title="verificar_versiones.py"
            output="2.1.x 2.2.x 1.6.x"
          />
          <MistakeCard
            title="Instalar paquetes globales sin entorno virtual y romper scripts antiguos"
            language="bash"
            wrongCode={`pip install scikit-learn --break-system-packages`}
            errorText="Mezcla dependencias de múltiples proyectos y complica reproducir resultados."
            fixedCode={`python -m venv .venv && pip install -r requirements.txt`}
            explanation="Mantener un requirements.txt congelado asegura que tu modelo entrene igual meses después."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Crea un .venv en tu carpeta de práctica, instala numpy/pandas/scikit-learn y exporta tus versiones con pip freeze."
            ]}
            solutionCode={`pip freeze > requirements.txt`}
            language="bash"
            solutionExplanation="Cualquier compañero podrá replicar tu entorno exacto con pip install -r requirements.txt."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-02" accentColor="orange" objective="Preparas entornos reproducibles de ciencia de datos sin ensuciar el sistema." />

          {/* CAP 3 */}
          <h2 id="numpy-vectores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 3. NumPy desde cero: vectores, matrices y vectorización rápida
          </h2>
          <p>
            <strong>Introducción:</strong> Las listas normales de Python son lentas para multiplicar millones de números. <strong>NumPy</strong> almacena bloques contiguos en memoria C y opera sobre vectores completos en una sola línea (<strong>vectorización</strong>), hasta 50x más rápido que un bucle <code>for</code>.
          </p>
          <CodeBlock
            code={`import numpy as np

precios = np.array([100.0, 250.0, 80.0])
con_iva = precios * 1.16          # vectorización sin bucle for
print("Con IVA:", con_iva)
print("Media:", precios.mean(), "Shape:", precios.shape)`}
            language="python"
            title="numpy_vectorizacion.py"
            output={`Con IVA: [116.  290.   92.8]
Media: 143.33333333333334 Shape: (3,)`}
          />
          <CodeBlock
            code={`# Matriz 2D de características (filas = ejemplos, columnas = features)
matriz = np.array([[45, 1], [80, 3], [120, 4]])
print("Filas x Columnas:", matriz.shape)
print("Solo columna metros:", matriz[:, 0])`}
            language="python"
            title="numpy_matrices.py"
            output={`Filas x Columnas: (3, 2)
Solo columna metros: [ 45  80 120]`}
          />
          <MistakeCard
            title="Pasar arreglos 1D (shape (n,)) a estimadores de Scikit-Learn que esperan X en 2D"
            language="python"
            wrongCode={`X = np.array([10, 20, 30]) # ValueError: Expected 2D array, got 1D array`}
            errorText="Scikit-Learn exige siempre (n_muestras, n_features) aunque tengas 1 sola columna."
            fixedCode={`X = np.array([10, 20, 30]).reshape(-1, 1) # shape (3, 1)`}
            explanation="El parámetro -1 le indica a NumPy calcular automáticamente el número de filas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Crea un arreglo NumPy de 5 temperaturas en Celsius y conviértelas todas a Fahrenheit (C * 1.8 + 32) sin usar bucles."
            ]}
            solutionCode={`c = np.array([0, 10, 20, 30, 35])
f = c * 1.8 + 32
print(f)  # [32. 50. 68. 86. 95.]`}
            language="python"
            solutionExplanation="Las operaciones aritméticas sobre arrays se aplican elemento a elemento (broadcasting)."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-03" accentColor="orange" objective="Operas vectores y matrices con NumPy evitando bucles Python innecesarios." />

          {/* CAP 4 */}
          <h2 id="pandas-eda" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 4. Pandas práctico: cargar CSVs, filtrar y análisis exploratorio (EDA)
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de entrenar cualquier algoritmo debes mirar tus datos con ojo crítico (<strong>EDA</strong>): cuántas filas hay, qué columnas son texto o números, si existen precios negativos imposibles o valores faltantes.
          </p>
          <CodeBlock
            code={`import pandas as pd

df = pd.DataFrame({
    'ciudad': ['Lima', 'Bogotá', 'Lima', 'Madrid'],
    'metros': [60, 85, 110, 50],
    'precio': [110000, 155000, 210000, 180000]
})

print(df.describe())
print(df.groupby('ciudad')['precio'].mean())`}
            language="python"
            title="pandas_eda.py"
            output={`          metros         precio
count   4.000000       4.000000
mean   76.250000  163750.000000`}
          />
          <CodeBlock
            code={`# Filtrar filas reales con condiciones combinadas
grandes_lima = df[(df['ciudad'] == 'Lima') & (df['metros'] >= 80)]
print(grandes_lima[['metros', 'precio']])`}
            language="python"
            title="pandas_filtros.py"
            output={`   metros  precio
2     110  210000`}
          />
          <MistakeCard
            title="Usar 'and' u 'or' normales de Python entre columnas de Pandas en vez de '&' y '|'"
            language="python"
            wrongCode={`df[df['ciudad'] == 'Lima' and df['metros'] > 50]`}
            errorText="Lanza ValueError: The truth value of a Series is ambiguous."
            fixedCode={`df[(df['ciudad'] == 'Lima') & (df['metros'] > 50)]`}
            explanation="Envuelve cada comparación entre paréntesis y combínalas con & (AND) o | (OR)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea una columna calculada 'precio_m2' dividiendo df['precio'] entre df['metros'] en una línea."
            ]}
            solutionCode={`df['precio_m2'] = (df['precio'] / df['metros']).round(2)`}
            language="python"
            solutionExplanation="Crear features informativas (Feature Engineering) suele aportar más mejora que cambiar de algoritmo."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-04" accentColor="orange" objective="Exploras tablas reales y creas variables derivadas con Pandas." />

          {/* CAP 5 */}
          <h2 id="limpieza-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 5. Limpieza real: valores nulos, duplicados, outliers y encoding
          </h2>
          <p>
            <strong>Introducción:</strong> Los algoritmos matemáticos no aceptan strings crudos como <code>"Lima"</code> ni casillas vacías <code>NaN</code>. Con <code>SimpleImputer</code> rellenas huecos con la mediana y con <code>OneHotEncoder</code> traduces categorías a columnas binarias seguras.
          </p>
          <CodeBlock
            code={`from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder
import numpy as np

edades = np.array([[25], [np.nan], [35], [40]])
imputer = SimpleImputer(strategy='median')
print("Edades imputadas:", imputer.fit_transform(edades).ravel())`}
            language="python"
            title="imputacion_nulos.py"
            output="Edades imputadas: [25. 35. 35. 40.]"
          />
          <CodeBlock
            code={`# Traducir categorías sin inventar jerarquías falsas
enc = OneHotEncoder(sparse_output=False, handle_unknown='ignore')
ciudades = [['Lima'], ['Bogotá'], ['Lima']]
print(enc.fit_transform(ciudades))`}
            language="python"
            title="onehot_encoding.py"
            output={`[[0. 1.]
 [1. 0.]
 [0. 1.]]`}
          />
          <MistakeCard
            title="Codificar ciudades como 1, 2, 3 en una sola columna numérica"
            language="python"
            wrongCode={`ciudad_num = {'Bogotá': 1, 'Lima': 2, 'Madrid': 3}`}
            errorText="Un modelo lineal creerá que Madrid vale el triple que Bogotá o es el promedio de ambas."
            fixedCode={`OneHotEncoder(handle_unknown='ignore')`}
            explanation="Solo usa ordinales numéricos cuando exista orden natural real (Bajo=1, Medio=2, Alto=3)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿Por qué se añade handle_unknown='ignore' a OneHotEncoder para producción?"
            ]}
            solutionCode={`# Evita que tu API lance un error 500 si mañana llega un usuario desde una ciudad nueva no vista al entrenar.`}
            language="python"
            solutionExplanation="Simplemente codificará esa categoría desconocida como ceros sin romper la predicción."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Datos y Limpieza"
            question="¿Por qué conviene usar OneHotEncoder en vez de asignar 1, 2, 3 a ciudades como 'Lima', 'Bogotá' y 'Madrid'?"
            options={[
              "Para no inventar un orden matemático falso entre categorías sin jerarquía",
              "Porque Pandas no permite guardar texto",
              "Para eliminar filas duplicadas",
              "Para ejecutar entrenamiento en GPU"
            ]}
            correctIndex={0}
            explanation="Correcto: los modelos numéricos interpretan 3 > 1 como magnitud mayor, lo cual distorsiona variables nominales."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-05" accentColor="orange" objective="Limpias nulos y codificas variables categóricas de forma segura." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Modelado Clásico con Scikit-Learn</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: prevención de Data Leakage, regresión, clasificación y Pipelines.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="train-test-leakage" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 6. División Train / Validation / Test y prevención de Data Leakage
          </h2>
          <p>
            <strong>Introducción:</strong> Evaluar tu modelo con las mismas filas que memorizó es hacerse trampa al solitario. Siempre separas un porcentaje (20 %) como caja fuerte de <strong>test</strong> desde el minuto uno, antes de imputar nulos o escalar.
          </p>
          <CodeBlock
            code={`from sklearn.model_selection import train_test_split
import numpy as np

X = np.arange(20).reshape(10, 2)
y = np.array([0, 0, 0, 1, 0, 1, 0, 1, 1, 1])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
print("Train:", X_train.shape, "Test:", X_test.shape)`}
            language="python"
            title="train_test_split_limpio.py"
            output="Train: (8, 2) Test: (2, 2)"
          />
          <CodeBlock
            code={`from sklearn.preprocessing import StandardScaler
# Correcto: aprender media y desviación SOLO de X_train
scaler = StandardScaler().fit(X_train)
X_train_norm = scaler.transform(X_train)
X_test_norm = scaler.transform(X_test)  # nunca fit_transform sobre X_test`}
            language="python"
            title="escalado_sin_leakage.py"
          />
          <MistakeCard
            title="Normalizar todo el dataset antes de llamar a train_test_split (Data Leakage)"
            language="python"
            wrongCode={`X_scaled = StandardScaler().fit_transform(X) # filtró media del test
X_tr, X_te = train_test_split(X_scaled)`}
            errorText="Infla artificialmente el rendimiento en pruebas respecto al mundo real."
            fixedCode={`# Separa primero, y haz fit_transform solo en X_train (o mete StandardScaler en un Pipeline)`}
            explanation="Todo parámetro aprendido (media, mediana, vocabulario) debe calcularse únicamente sobre datos de entrenamiento."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Qué logra añadir stratify=y en train_test_split cuando tienes solo un 10 % de clase positiva?"
            ]}
            solutionCode={`# Mantiene exactamente ese 10 % en train y 10 % en test sin quedar sin casos positivos por azar.`}
            language="python"
            solutionExplanation="En clasificación desbalanceada siempre conviene usar stratify=y."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-06" accentColor="orange" objective="Proteges la validez de tus experimentos separando datos sin fugas." />

          {/* CAP 7 */}
          <h2 id="regresion-metricas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 7. Regresión Lineal y métricas continuas (MAE, RMSE y R²)
          </h2>
          <p>
            <strong>Introducción:</strong> Predecir una cantidad continua sigue siempre la misma API universal en Scikit-Learn: <code>fit()</code> aprende de ejemplos pasados, <code>predict()</code> estima casos nuevos, y luego comparas error en unidades reales usando <strong>MAE</strong> y <strong>RMSE</strong>.
          </p>
          <CodeBlock
            code={`from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, root_mean_squared_error
import numpy as np

metros = np.array([[40], [60], [80], [100], [120]])
precios = np.array([82, 118, 162, 198, 241]) # miles

modelo = LinearRegression().fit(metros[:4], precios[:4])
pred = modelo.predict(metros[4:])
print("Predicción 120m²:", round(pred[0], 1), "MAE:", round(mean_absolute_error(precios[4:], pred), 2))`}
            language="python"
            title="regresion_lineal.py"
            output="Predicción 120m²: 239.0 MAE: 2.0"
          />
          <CodeBlock
            code={`from sklearn.metrics import r2_score
y_true = [100, 150, 200]
y_hat = [105, 145, 198]
print("RMSE:", round(root_mean_squared_error(y_true, y_hat), 2), "R²:", round(r2_score(y_true, y_hat), 3))`}
            language="python"
            title="rmse_y_r2.py"
            output="RMSE: 4.24 R²: 0.989"
          />
          <MistakeCard
            title="Confiar solo en R² sin mirar MAE en dólares o minutos"
            language="python"
            wrongCode={`# Ver R² = 0.85 sin saber si el error medio es $200 o $45,000`}
            errorText="Un R² alto en un rango amplio puede esconder errores inaceptables para negocio."
            fixedCode={`# Reporta siempre MAE (error promedio directo) junto a RMSE`}
            explanation="Cualquier persona de negocio entiende 'nos equivocamos en promedio por ±2.0 mil dólares'."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Si modelo A tiene MAE=4, RMSE=4 y modelo B tiene MAE=4, RMSE=15, ¿qué está ocurriendo en el modelo B?"
            ]}
            solutionCode={`# El modelo B tiene algunos errores extremos muy grandes (outliers) que RMSE castiga al elevarlos al cuadrado.`}
            language="python"
            solutionExplanation="Comparar MAE vs RMSE revela de inmediato si hay casos puntuales muy desviados."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-07" accentColor="orange" objective="Entrenas modelos de regresión y traduces errores a métricas entendibles." />

          {/* CAP 8 */}
          <h2 id="clasificacion-arboles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. Clasificación: Regresión Logística y Árboles de Decisión
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando quieres decidir categorías (¿comprará o no?, ¿es spam?) usas clasificadores. La <strong>Regresión Logística</strong> devuelve probabilidades calibradas entre 0 y 1 (<code>predict_proba</code>), mientras que un <strong>Árbol de Decisión</strong> encadena preguntas fáciles de explicar visualmente.
          </p>
          <CodeBlock
            code={`from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier

X = [[10, 0], [50, 2], [90, 5], [120, 6]] # [visitas, descargas]
y = [0, 0, 1, 1]                          # 1 = convirtió

clf = LogisticRegression().fit(X, y)
print("Clase:", clf.predict([[75, 3]])[0], "Probabilidad:", clf.predict_proba([[75, 3]])[0][1].round(2))`}
            language="python"
            title="clasificador_logistica.py"
            output="Clase: 1 Probabilidad: 0.91"
          />
          <CodeBlock
            code={`# Árbol de decisión con profundidad controlada para no memorizar ruido
arbol = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X, y)
print("Predicción árbol:", arbol.predict([[20, 1]])[0])`}
            language="python"
            title="arbol_decision.py"
            output="Predicción árbol: 0"
          />
          <MistakeCard
            title="Dejar DecisionTreeClassifier() sin limitar max_depth ni min_samples_leaf"
            language="python"
            wrongCode={`DecisionTreeClassifier().fit(X_train, y_train) # crece hasta tener 1 hoja por ejemplo`}
            errorText="Alcanza 100 % en train memorizando ruido y cae estrepitosamente en test."
            fixedCode={`DecisionTreeClassifier(max_depth=5, min_samples_leaf=10)`}
            explanation="Podar la profundidad máxima obliga al árbol a quedarse solo con reglas generales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "¿Qué método usas en Scikit-Learn si quieres cambiar el umbral de decisión de 0.5 a 0.8 antes de alertar?"
            ]}
            solutionCode={`prob_alta = clf.predict_proba(X_test)[:, 1] >= 0.8`}
            language="python"
            solutionExplanation="predict() siempre usa 0.5 fijo; predict_proba() te da control total según el costo del error."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-08" accentColor="orange" objective="Entrenas clasificadores y ajustas umbrales de probabilidad." />

          {/* CAP 9 */}
          <h2 id="metricas-clasificacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 9. Matriz de confusión, Precision, Recall, F1 y ROC-AUC
          </h2>
          <p>
            <strong>Introducción:</strong> No todos los errores cuestan lo mismo. Bloquear por error una tarjeta legítima molesta al cliente (<strong>Falso Positivo</strong>); dejar pasar un fraude real cuesta dinero (<strong>Falso Negativo</strong>). La matriz de confusión mide ambos por separado.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Métrica</th>
                  <th className="px-4 py-3 font-bold">Qué optimiza</th>
                  <th className="px-4 py-3 font-bold">Cuándo priorizarla</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Precision</td>
                  <td className="px-4 py-3 text-slate-700">Minimizar falsas alarmas</td>
                  <td className="px-4 py-3 text-slate-600">Filtro de spam o bloqueos automáticos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Recall</td>
                  <td className="px-4 py-3 text-slate-700">Detectar la mayoría de casos reales</td>
                  <td className="px-4 py-3 text-slate-600">Detección médica, fraude o fallos críticos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">F1-Score</td>
                  <td className="px-4 py-3 text-slate-700">Equilibrio Precision / Recall</td>
                  <td className="px-4 py-3 text-slate-600">Datasets desbalanceados generales</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`from sklearn.metrics import classification_report, confusion_matrix

y_real = [0, 0, 1, 1, 0, 1]
y_pred = [0, 1, 1, 0, 0, 1]
print(confusion_matrix(y_real, y_pred))
print(classification_report(y_real, y_pred, digits=2))`}
            language="python"
            title="matriz_confusion_reporte.py"
            output={`[[2 1]
 [1 2]]`}
          />
          <MistakeCard
            title="Presumir un modelo con 99 % de accuracy cuando solo el 1 % de los casos son positivos"
            language="python"
            wrongCode={`accuracy_score(y_real, [0]*len(y_real)) # 0.99 pero Recall clase 1 = 0.00`}
            errorText="El modelo no detecta absolutamente nada del evento que querías capturar."
            fixedCode={`classification_report(y_real, y_pred) # inspecciona Recall y F1 de la clase minoritaria`}
            explanation="Mira siempre las métricas por clase cuando exista desbalanceo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "En un detector de correos spam importantes para ejecutivos, ¿qué métrica cuidas más: Precision o Recall?"
            ]}
            solutionCode={`# Precision: prefieres dejar pasar 1 spam a la bandeja antes que enviar una factura real importante a la carpeta spam.`}
            language="python"
            solutionExplanation="Traducir métricas estadísticas a costo del error humano es el núcleo del ML aplicado."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-09" accentColor="orange" objective="Evalúas clasificadores usando matriz de confusión, Precision, Recall y F1." />

          {/* CAP 10 */}
          <h2 id="ensembles-pipelines" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-orange-600 shrink-0" /> 10. Random Forest, Gradient Boosting y Pipelines de Scikit-Learn
          </h2>
          <p>
            <strong>Introducción:</strong> Los modelos más ganadores en datos tabulares combinan decenas o cientos de árboles: <strong>Random Forest</strong> y <strong>Gradient Boosting</strong>. Y envolviendo todo el preprocesamiento dentro de un <strong>Pipeline</strong> + <code>ColumnTransformer</code> obtienes un flujo limpio imposible de filtrar datos.
          </p>
          <CodeBlock
            code={`from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import RandomForestClassifier

prep = ColumnTransformer([
    ('num', StandardScaler(), ['edad', 'ingresos']),
    ('cat', OneHotEncoder(handle_unknown='ignore'), ['ciudad'])
])

pipe = Pipeline([
    ('prep', prep),
    ('clf', RandomForestClassifier(n_estimators=100, random_state=42))
])`}
            language="python"
            title="pipeline_completo.py"
          />
          <MistakeCard
            title="Aplicar transformaciones sueltas en notebook y olvidar alguna al servir en API"
            language="python"
            wrongCode={`# En notebook escalar 'edad', pero en FastAPI enviar 'edad' cruda al modelo`}
            errorText="Produce predicciones absurdas silenciosamente sin lanzar excepción."
            fixedCode={`# Guarda y despliega el Pipeline entero: recibe datos crudos y los transforma de forma idéntica`}
            explanation="Un Pipeline garantiza simetría absoluta entre entrenamiento e inferencia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Cambia el último paso del Pipeline anterior de RandomForestClassifier a HistGradientBoostingClassifier."
            ]}
            solutionCode={`from sklearn.ensemble import HistGradientBoostingClassifier
# ('clf', HistGradientBoostingClassifier(random_state=42))`}
            language="python"
            solutionExplanation="HistGradientBoostingClassifier viene incluido en Scikit-Learn, soporta nulos nativos y vuela en tablas grandes."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Modelado y Evaluación"
            question="¿Qué ventaja principal ofrece encapsular StandardScaler y RandomForestClassifier dentro de un Pipeline de Scikit-Learn?"
            options={[
              "Previene Data Leakage ajustando transformadores solo en entrenamiento y garantiza preprocesamiento idéntico al predecir",
              "Convierte automáticamente CSVs a bases NoSQL",
              "Elimina la necesidad de dividir en train y test",
              "Aumenta automáticamente el dataset al doble de filas"
            ]}
            correctIndex={0}
            explanation="Correcto: el Pipeline evita errores humanos entre entrenamiento e inferencia y fugas en validación cruzada."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-10" accentColor="orange" objective="Construyes Pipelines limpios combinando preprocesamiento y ensembles." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Evaluación Profunda y Producción</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: ajuste de hiperparámetros, K-Means, PyTorch básico y despliegue.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="overfitting-cv" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 11. Overfitting, Underfitting, Validación Cruzada y GridSearchCV
          </h2>
          <p>
            <strong>Introducción:</strong> Con <strong>K-Fold Cross Validation</strong> entrenas y evalúas 5 veces sobre distintas particiones del entrenamiento para medir estabilidad real y buscar los mejores hiperparámetros con <code>GridSearchCV</code> o <code>RandomizedSearchCV</code> sin tocar jamás el conjunto test.
          </p>
          <CodeBlock
            code={`from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
scores = cross_val_score(RandomForestClassifier(max_depth=4, random_state=42), X, y, cv=5)
print("F1/Acc promedio 5-fold:", scores.mean().round(3), "+/-", scores.std().round(3))`}
            language="python"
            title="validacion_cruzada.py"
            output="F1/Acc promedio 5-fold: 0.967 +/- 0.021"
          />
          <CodeBlock
            code={`from sklearn.model_selection import GridSearchCV
param_grid = {'max_depth': [2, 4, 6], 'n_estimators': [50, 150]}
busqueda = GridSearchCV(RandomForestClassifier(random_state=42), param_grid, cv=5)
busqueda.fit(X, y)
print("Mejores parámetros:", busqueda.best_params_)`}
            language="python"
            title="gridsearch_hiperparametros.py"
            output="Mejores parámetros: {'max_depth': 4, 'n_estimators': 50}"
          />
          <MistakeCard
            title="Ajustar hiperparámetros mirando repetidamente el conjunto test hasta optimizarlo manualmente"
            language="python"
            wrongCode={`# Probar 40 combinaciones y elegir la que dio mejor nota en X_test`}
            errorText="Sobreajustas al test final y pierdes tu referencia real."
            fixedCode={`# Usa GridSearchCV(cv=5) sobre X_train; toca X_test una sola vez al final`}
            explanation="Tu conjunto de test debe abrirse únicamente como examen final definitivo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si un modelo saca 99.8 % en train y 68 % en validación cruzada, ¿tiene Overfitting o Underfitting?"
            ]}
            solutionCode={`# Overfitting claro: memorizó demasiado el entrenamiento y requiere regularización, menos profundidad o más datos.`}
            language="python"
            solutionExplanation="La brecha grande entre train y validación es la firma clásica del sobreajuste."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-11" accentColor="orange" objective="Diagnosticas overfitting y optimizas hiperparámetros con validación cruzada." />

          {/* CAP 12 */}
          <h2 id="no-supervisado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 12. Aprendizaje no supervisado: Clustering K-Means y reducción PCA
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando no dispones de etiquetas previas, <strong>K-Means</strong> descubre segmentos parecidos automáticamente (por ejemplo 3 perfiles de compradores), mientras <strong>PCA</strong> comprime decenas de variables manteniendo la mayor información posible para visualizar o acelerar modelos.
          </p>
          <CodeBlock
            code={`from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import numpy as np

clientes = np.array([[2, 120], [3, 140], [25, 1800], [30, 2100]]) # [visitas, gasto]
escalado = StandardScaler().fit_transform(clientes)
grupos = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(escalado)
print("Segmento asignado:", grupos)`}
            language="python"
            title="kmeans_segmentacion.py"
            output="Segmento asignado: [0 0 1 1]"
          />
          <CodeBlock
            code={`from sklearn.decomposition import PCA
# Reducir 4 dimensiones correlacionadas a 2 componentes principales para graficar
pca = PCA(n_components=2, random_state=42)
proyectado = pca.fit_transform(StandardScaler().fit_transform([[1,2,3,4],[2,4,6,8],[5,6,7,9]]))
print("Varianza explicada:", pca.explained_variance_ratio_.round(2))`}
            language="python"
            title="pca_reduccion.py"
            output="Varianza explicada: [0.99 0.01]"
          />
          <MistakeCard
            title="Correr K-Means sin escalar variables de magnitudes distintas"
            language="python"
            wrongCode={`# Mezclar edad (20-70) con salario (15000-150000) sin StandardScaler`}
            errorText="La distancia euclidiana ignora por completo la edad porque los salarios son miles de veces más grandes."
            fixedCode={`# Escala siempre con StandardScaler antes de K-Means, PCA o KNN`}
            explanation="Cualquier algoritmo basado en distancias necesita todas las columnas en la misma escala."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué métrica ayuda a evaluar si elegiste un número adecuado de clusters K sin tener etiquetas?"
            ]}
            solutionCode={`from sklearn.metrics import silhouette_score # valores cercanos a 1 indican grupos bien separados`}
            language="python"
            solutionExplanation="Combinar el método del codo (inercia) con Silhouette Score ayuda a escoger K."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-12" accentColor="orange" objective="Segmentas datos sin etiquetas con K-Means correctamente escalado." />

          {/* CAP 13 */}
          <h2 id="pytorch-intro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 13. Introducción práctica a Redes Neuronales con PyTorch
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando pasas a imágenes, audio o texto complejo entran las redes neuronales. En <strong>PyTorch</strong> cada entrenamiento sigue 4 pasos claros: pase hacia adelante (<code>forward</code>), calcular error (<code>loss</code>), derivar gradientes (<code>loss.backward()</code>) y actualizar pesos (<code>optimizer.step()</code>).
          </p>
          <CodeBlock
            code={`import torch
import torch.nn as nn

modelo = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))
criterio = nn.MSELoss()
optimizador = torch.optim.Adam(modelo.parameters(), lr=0.01)

X = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
y = torch.tensor([[5.0], [11.0]])

for _ in range(100):
    optimizador.zero_grad()
    loss = criterio(modelo(X), y)
    loss.backward()
    optimizador.step()
print("Loss final:", round(loss.item(), 4))`}
            language="python"
            title="red_neuronal_pytorch.py"
            output="Loss final: 0.0012"
          />
          <MistakeCard
            title="Olvidar optimizer.zero_grad() dentro del bucle de entrenamiento"
            language="python"
            wrongCode={`loss.backward()
optimizer.step() # acumula gradientes de épocas pasadas`}
            errorText="La red diverge o aprende con dirección errónea."
            fixedCode={`optimizer.zero_grad() # limpiar gradientes al inicio de cada lote`}
            explanation="PyTorch acumula gradientes por diseño; poner zero_grad() cada paso es obligatorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué debes envolver alrededor de tu evaluación/predicción final en PyTorch para ahorrar memoria y evitar cálculo de gradientes?"
            ]}
            solutionCode={`with torch.no_grad():
    pred = modelo(X_test)`}
            language="python"
            solutionExplanation="En inferencia no entrenas pesos, por eso torch.no_grad() acelera y ahorra RAM."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Optimización y PyTorch"
            question="¿Por qué es obligatorio escalar con StandardScaler antes de ejecutar K-Means o PCA?"
            options={[
              "Porque usan distancias matemáticas donde columnas con números grandes dominarían por completo a columnas pequeñas",
              "Porque PyTorch no acepta enteros",
              "Para eliminar valores nulos",
              "Para convertir texto a JSON"
            ]}
            correctIndex={0}
            explanation="Correcto: igualar medias y desviaciones evita que el salario en miles opaque la edad en decenas."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-13" accentColor="orange" objective="Comprendes el bucle de entrenamiento de redes neuronales en PyTorch." />

          {/* CAP 14 */}
          <h2 id="despliegue-drift" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 14. Exportar modelos (joblib/ONNX), API con FastAPI y data drift
          </h2>
          <p>
            <strong>Introducción:</strong> Un modelo guardado en un notebook no genera valor hasta que responde peticiones reales. Exportas el <code>Pipeline</code> con <strong>joblib</strong>, lo sirves detrás de <strong>FastAPI</strong> y vigilas que las entradas en producción no se desvíen (<strong>Data Drift</strong>).
          </p>
          <CodeBlock
            code={`import joblib
from fastapi import FastAPI
import pandas as pd

app = FastAPI()
modelo = joblib.load('modelo_ventas.joblib')

@app.post('/predecir')
def predecir(metros: float, ciudad: str):
    fila = pd.DataFrame([{'metros': metros, 'ciudad': ciudad}])
    pred = float(modelo.predict(fila)[0])
    return {'precio_estimado': round(pred, 2)}`}
            language="python"
            title="servir_modelo_fastapi.py"
          />
          <CodeBlock
            code={`# Guardar versión entrenada junto a metadatos para auditar Data Drift
import joblib
bundle = {'pipeline': 'pipe_v1', 'features': ['metros', 'ciudad'], 'fecha': '2026-12-02'}
# joblib.dump(bundle, 'modelo_v1.joblib')
print("Artefacto listo:", bundle['features'])`}
            language="python"
            title="guardar_artefacto_joblib.py"
            output="Artefacto listo: ['metros', 'ciudad']"
          />
          <MistakeCard
            title="Reentrenar el modelo completo dentro de cada petición HTTP"
            language="python"
            wrongCode={`@app.post('/predecir')
def predecir(): modelo = entrenar_todo()`}
            errorText="Tarda minutos por usuario y satura el servidor."
            fixedCode={`# Carga el artefacto .joblib una única vez al arrancar la app y solo llama a .predict()`}
            explanation="Entrenar ocurre offline (batch/CI); servir ocurre en pocos milisegundos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Menciona qué 2 cosas conviene registrar en logs cada vez que tu API de ML devuelve una predicción."
            ]}
            solutionCode={`# 1. Versión exacta del modelo usado y características de entrada anonimizadas.
# 2. Latencia y la predicción devuelta para cruzarla luego con el resultado real (detección de drift).`}
            language="python"
            solutionExplanation="Sin trazabilidad histórica nunca sabrás cuándo tu modelo envejeció."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-14" accentColor="orange" objective="Despliegas modelos reales en FastAPI y planificas monitoreo de Data Drift." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema ML Profesional</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: herramientas del ecosistema y siguiente paso práctico.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-ml" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 15. Ecosistema ML aplicado: Scikit-Learn, PyTorch, Hugging Face y MLflow
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya entiendes cómo encajan las grandes piezas del ecosistema: <strong>Scikit-Learn / LightGBM</strong> para tablas, <strong>PyTorch y Hugging Face</strong> para visión y lenguaje preentrenado, y <strong>MLflow</strong> para registrar cada experimento y sus métricas sin perder scripts.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Área</th>
                  <th className="px-4 py-3 font-bold">Herramienta líder</th>
                  <th className="px-4 py-3 font-bold">Uso práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Datos tabulares</td>
                  <td className="px-4 py-3 text-slate-700">Scikit-Learn, XGBoost, LightGBM</td>
                  <td className="px-4 py-3 text-slate-600">Churn, precios, riesgo, demanda</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Deep Learning / NLP</td>
                  <td className="px-4 py-3 text-slate-700">PyTorch, Hugging Face Transformers</td>
                  <td className="px-4 py-3 text-slate-600">Visión, clasificación de texto, embeddings</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Tracking / MLOps</td>
                  <td className="px-4 py-3 text-slate-700">MLflow, FastAPI, ONNX</td>
                  <td className="px-4 py-3 text-slate-600">Versionar modelos y servir en producción</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Ejemplo conceptual de seguimiento de experimento con MLflow
# import mlflow
# with mlflow.start_run():
#     mlflow.log_param("max_depth", 5)
#     mlflow.log_metric("f1_test", 0.89)
print("Registrar parámetros y métricas evita olvidar qué funcionó mejor.")`}
            language="python"
            title="tracking_experimentos.py"
            output="Registrar parámetros y métricas evita olvidar qué funcionó mejor."
          />
          <MistakeCard
            title="Cambiar 5 cosas a la vez sin guardar el baseline inicial"
            language="python"
            wrongCode={`# Modificar features, algoritmo e hiperparámetros sin anotar métrica base`}
            errorText="No sabes qué cambio ayudó realmente y cuál empeoró el modelo."
            fixedCode={`# Crea primero un baseline simple (LogisticRegression / DummyRegressor) y mejora paso a paso midiendo`}
            explanation="Un baseline sencillo en 10 minutos te da el piso mínimo contra el cual justificar cualquier complejidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 proyectos prácticos siguientes y ejecútalo en un archivo .py o notebook hoy mismo."
            ]}
            solutionCode={`# Empieza por el Proyecto 1 (Predictor de precios) o el Proyecto 3 (Detector de fuga de clientes con Pipeline).`}
            language="python"
            solutionExplanation="Construir un proyecto de extremo a extremo consolida todo lo aprendido."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Cuál debe ser siempre tu primer paso al atacar un problema real de Machine Learning en Python?"
            options={[
              "Explorar los datos, separar Train/Test limpio y entrenar un baseline sencillo para medir el punto de partida",
              "Descargar el modelo neuronal más grande disponible sin limpiar nulos",
              "Calcular la media sobre todo el CSV antes del split",
              "Optimizar durante 3 días hiperparámetros sobre el conjunto test"
            ]}
            correctIndex={0}
            explanation="Correcto: datos limpios, split honesto y baseline rápido siempre vencen a la complejidad prematura."
          />
          <ChapterCompleteButton guideSlug="machine-learning-python" chapterId="ml-15" accentColor="orange" objective="Dominas el flujo de extremo a extremo desde los datos crudos hasta producción." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 6 Proyectos Prácticos de Machine Learning
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Predictor de precios de vivienda con Regresión Lineal</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
import numpy as np

X = np.array([[45,1],[60,2],[75,2],[90,3],[110,3],[130,4]])
y = np.array([95, 130, 160, 195, 235, 280])
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.33, random_state=42)
m = LinearRegression().fit(X_tr, y_tr)
print("MAE (miles):", round(mean_absolute_error(y_te, m.predict(X_te)), 2))`}
              language="python"
              title="proyecto_1_precios_vivienda.py"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Filtro anti-spam de texto con TF-IDF y Regresión Logística</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

textos = ["gana dinero rápido clic aquí", "reunión equipo martes 10am", "premio gratis reclama ya", "adjunto factura mensual"]
labels = [1, 0, 1, 0]
spam_clf = Pipeline([('tfidf', TfidfVectorizer()), ('clf', LogisticRegression())]).fit(textos, labels)
print("¿Es spam?:", spam_clf.predict(["reclama premio dinero ahora"])[0])`}
              language="python"
              title="proyecto_2_detector_spam.py"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Predictor de abandono (Churn) con Pipeline completo</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
import pandas as pd

df = pd.DataFrame({'meses': [1, 24, None, 12], 'tickets': [5, 0, 4, 1], 'churn': [1, 0, 1, 0]})
pipe = Pipeline([('imp', SimpleImputer(strategy='median')), ('sc', StandardScaler()), ('rf', RandomForestClassifier(random_state=42))])
pipe.fit(df[['meses', 'tickets']], df['churn'])
print("Riesgo churn:", pipe.predict([[2, 4]])[0])`}
              language="python"
              title="proyecto_3_churn_pipeline.py"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Segmentador automático de clientes con K-Means</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

seg = Pipeline([('sc', StandardScaler()), ('km', KMeans(n_clusters=3, n_init=10, random_state=42))])
datos = [[1, 30], [2, 45], [10, 400], [12, 450], [30, 2200], [35, 2500]]
print("Clusters:", seg.fit_predict(datos))`}
              language="python"
              title="proyecto_4_segmentacion_kmeans.py"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Clasificador binario en PyTorch con bucle completo</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`import torch, torch.nn as nn

net = nn.Sequential(nn.Linear(2, 4), nn.ReLU(), nn.Linear(4, 1), nn.Sigmoid())
loss_fn = nn.BCELoss()
opt = torch.optim.Adam(net.parameters(), lr=0.05)
X = torch.tensor([[0.1, 0.2], [0.9, 0.8]])
y = torch.tensor([[0.0], [1.0]])
for _ in range(50):
    opt.zero_grad(); l = loss_fn(net(X), y); l.backward(); opt.step()
print("Probabilidad alta:", round(net(torch.tensor([[0.85, 0.9]])).item(), 2))`}
              language="python"
              title="proyecto_5_pytorch_binario.py"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Serializar Pipeline y validarlo antes de servir</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`import joblib
# Guardar artefacto único listo para FastAPI / Docker
# joblib.dump(pipe, 'churn_v1.joblib')
# cargado = joblib.load('churn_v1.joblib')
# assert cargado.predict([[2, 4]])[0] in (0, 1)
print("Contrato de inferencia listo para API")`}
              language="python"
              title="proyecto_6_export_joblib.py"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario Técnico de Machine Learning (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Machine Learning
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm shrink-0">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 border-t border-slate-200 pt-4 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          {/* RECURSOS */}
          <section id="recursos" className="not-prose mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://scikit-learn.org/stable/user_guide.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Scikit-Learn User Guide — Pipelines, Métricas y Modelos <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://pandas.pydata.org/docs/getting_started/index.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Pandas Documentation — Guía inicial de análisis tabular <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://pytorch.org/tutorials/beginner/basics/intro.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">PyTorch Official Tutorials — Fundamentos de Tensores y Autograd <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Probando payloads JSON para servir tu modelo FastAPI?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="machine-learning-python" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Da el Salto a Python Avanzado y LLMs
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Refuerza las bases de Python o combina tus datasets con modelos generativos, RAG y agentes en nuestra ruta de IA.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/ia-generativa-llm" className="no-underline bg-white text-orange-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  IA Generativa y LLMs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/python-moderno" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Python desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
