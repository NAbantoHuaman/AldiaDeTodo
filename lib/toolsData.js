export const toolsData = [
  {
    slug: 'calculadora-50-30-20',
    title: 'Calculadora de Presupuesto 50/30/20',
    shortTitle: 'Calculadora 50/30/20',
    description:
      'Divide tus ingresos mensuales netos en necesidades, deseos y ahorro o inversión con desglose mensual y anual en tu moneda.',
    category: 'Finanzas',
    iconName: 'Wallet',
    color: 'emerald',
    relatedGuideSlug: 'como-ahorrar-dinero',
    tags: ['presupuesto', 'ahorro', 'finanzas personales', '50/30/20'],
  },
  {
    slug: 'calculadora-interes-compuesto',
    title: 'Calculadora de Interés Compuesto',
    shortTitle: 'Interés Compuesto',
    description:
      'Simula el crecimiento de tu capital a largo plazo con aportes mensuales, tasa anual, frecuencia de capitalización y gráfico interactivo.',
    category: 'Finanzas',
    iconName: 'TrendingUp',
    color: 'indigo',
    relatedGuideSlug: 'inversion-etfs-bolsa',
    tags: ['inversión', 'interés compuesto', 'ahorro', 'finanzas'],
  },
  {
    slug: 'calculadora-fondo-emergencia',
    title: 'Calculadora de Fondo de Emergencia',
    shortTitle: 'Fondo de Emergencia',
    description:
      'Calcula cuánto dinero necesitas ahorrar según tus gastos fijos esenciales, estabilidad laboral y cuánto tiempo te tomará alcanzarlo.',
    category: 'Finanzas',
    iconName: 'ShieldCheck',
    color: 'teal',
    relatedGuideSlug: 'planificacion-financiera-asimetrica',
    tags: ['fondo de emergencia', 'seguridad financiera', 'gastos fijos'],
  },
  {
    slug: 'calculadora-tarifa-freelance',
    title: 'Calculadora de Tarifa Freelance por Hora',
    shortTitle: 'Tarifa Freelance',
    description:
      'Calcula cuánto cobrar por hora y por día para cubrir tus ingresos netos deseados, impuestos, gastos operativos y vacaciones.',
    category: 'Productividad',
    iconName: 'Briefcase',
    color: 'amber',
    relatedGuideSlug: 'freelancing-profesional',
    tags: ['freelance', 'tarifa por hora', 'impuestos', 'trabajo remoto'],
  },
  {
    slug: 'temporizador-pomodoro',
    title: 'Temporizador Pomodoro y Bloques de Enfoque',
    shortTitle: 'Temporizador Pomodoro',
    description:
      'Gestiona sesiones de concentración profunda (25 o 50 minutos), descansos programados y lista de tareas guardada en tu navegador.',
    category: 'Productividad',
    iconName: 'Clock',
    color: 'rose',
    relatedGuideSlug: 'gestion-tiempo-avanzada',
    tags: ['pomodoro', 'deep work', 'productividad', 'enfoque'],
  },
  {
    slug: 'formateador-json',
    title: 'Formateador y Validador JSON Online',
    shortTitle: 'Formateador JSON',
    description:
      'Valida, formatea, ordena claves o minifica documentos JSON al instante y 100% en tu navegador, sin enviar datos a servidores.',
    category: 'Tecnología',
    iconName: 'Braces',
    color: 'blue',
    relatedGuideSlug: 'javascript-es2026',
    tags: ['json', 'apis', 'desarrollo web', 'programación'],
  },
  {
    slug: 'generador-contrasenas',
    title: 'Generador de Contraseñas Seguras y Entropía',
    shortTitle: 'Generador de Contraseñas',
    description:
      'Crea claves criptográficamente aleatorias en tu dispositivo usando Web Crypto API y evalúa la entropía en bits de cualquier contraseña.',
    category: 'Tecnología',
    iconName: 'KeyRound',
    color: 'violet',
    relatedGuideSlug: 'ciberseguridad-personal',
    tags: ['seguridad', 'contraseñas', 'entropía', 'ciberseguridad'],
  },
];

export function getRelevantTools(categoryName = '') {
  const normalized = categoryName.toLowerCase();
  if (normalized.includes('finanza') || normalized.includes('econom')) {
    return toolsData.filter((t) => t.category === 'Finanzas');
  }
  if (
    normalized.includes('tecnolog') ||
    normalized.includes('ciencia') ||
    normalized.includes('program')
  ) {
    return toolsData.filter((t) => t.category === 'Tecnología');
  }
  if (
    normalized.includes('productiv') ||
    normalized.includes('crecimiento') ||
    normalized.includes('salud')
  ) {
    return toolsData.filter((t) =>
      ['temporizador-pomodoro', 'calculadora-tarifa-freelance', 'calculadora-50-30-20'].includes(
        t.slug
      )
    );
  }
  return toolsData.slice(0, 3);
}
