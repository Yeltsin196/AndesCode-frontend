// Contenido estático del Plan Estratégico AndesCode INC (escenas sin API).
// Estas escenas funcionan SIN internet: son el respaldo de toda la presentación.
// Datos estructurados (no prosa/ASCII) para que el dashboard los renderice
// como tarjetas, matrices y diagramas reales.

export interface OrganigramaNodo {
  id: string;
  title: string;
  parentId: string | null;
  note?: string;
  roles?: string[];
}

export interface Empresa {
  nombre: string;
  fundacion: { anio: number; sede: string };
  concepto: string;
  descripcion: string;
  mision: string;
  vision: string;
  politicas: string[];
  organigrama: OrganigramaNodo[];
}

export const EMPRESA: Empresa = {
  nombre: 'ANDESCODE INC',
  fundacion: { anio: 2017, sede: 'Miami, Florida' },
  concepto: 'Company Builder',
  descripcion:
    'Empresa global de inversión y desarrollo de software (apps móviles, web, blockchain, realidad virtual e inteligencia artificial).',
  mision:
    'Funcionar como motor de crecimiento para startups en todo el mundo mediante asignaciones de capital, equipos de ingeniería bajo demanda y mejores prácticas de gestión.',
  vision:
    'Ser el socio práctico de las startups en etapas Semilla, Serie A y B, con la oferta pionera de "escala bajo demanda" (scale on demand) en cada fase de su crecimiento.',
  politicas: [
    'Profesionalismo',
    'Productividad',
    'Dedicación',
    'Innovación',
    'Comunicación',
    'Formación',
    'Trabajo en equipo',
  ],
  organigrama: [
    { id: 'ceo', title: 'CEO', parentId: null, note: 'Executive Committee' },
    { id: 'opm', title: 'OPM', parentId: 'ceo' },
    { id: 'cto', title: 'CTO', parentId: 'ceo' },
    {
      id: 'projects',
      title: 'PROJECTS',
      parentId: 'cto',
      roles: ['PM', 'BA', 'UX/UI'],
    },
    {
      id: 'dev',
      title: 'Desarrollo',
      parentId: 'cto',
      roles: ['Frontend', 'Backend/Blockchain', 'Android', 'iOS', 'XR', 'QA'],
    },
    {
      id: 'infra',
      title: 'Infraestructura',
      parentId: 'cto',
      roles: ['ServiceDesk'],
    },
    { id: 'staff', title: 'Chief of Staff', parentId: 'ceo' },
    {
      id: 'internal',
      title: 'INTERNAL',
      parentId: 'staff',
      roles: ['Marketing', 'P. Develop.', 'Recruitment', 'Security'],
    },
    { id: 'coo', title: 'COO', parentId: 'ceo' },
    { id: 'cco', title: 'CCO', parentId: 'ceo' },
    { id: 'sales', title: 'Sales', parentId: 'cco' },
  ],
};

export interface DofaItem {
  id: string;
  texto: string;
}

export interface DofaEstrategia {
  cruce: string;
  texto: string;
}

export interface Dofa {
  fortalezas: DofaItem[];
  debilidades: DofaItem[];
  oportunidades: DofaItem[];
  amenazas: DofaItem[];
  estrategias: DofaEstrategia[];
}

export const DOFA: Dofa = {
  fortalezas: [
    { id: 'F1', texto: 'Equipos de ingeniería propios y multidisciplinarios' },
    { id: 'F2', texto: 'Capital propio (company builder)' },
    { id: 'F3', texto: 'Cultura de innovación/formación' },
    { id: 'F4', texto: 'Dominio de tecnologías emergentes (IA incluida)' },
    { id: 'F5', texto: 'Modelo "scale on demand"' },
  ],
  debilidades: [
    { id: 'D1', texto: 'El conocimiento vive en las personas: se pierde al rotar' },
    { id: 'D2', texto: 'Documentación manual y desactualizada' },
    { id: 'D3', texto: 'Revisión de código depende de los seniors' },
    { id: 'D4', texto: 'Due diligence intensivo en horas-hombre' },
    { id: 'D5', texto: 'Onboarding lento en rotaciones' },
    { id: 'D7', texto: 'Experiencia desde 2017 dispersa y sin capitalizar' },
  ],
  oportunidades: [
    { id: 'O1', texto: 'Madurez de la IA empresarial (Anthropic: Claude API/Code)' },
    { id: 'O2', texto: 'Startups exigen velocidad' },
    { id: 'O3', texto: 'Ser company builder "AI-first"' },
    { id: 'O4', texto: 'Reducción demostrable de costos' },
  ],
  amenazas: [
    { id: 'A1', texto: 'Competencia adoptando IA' },
    { id: 'A2', texto: 'Fuga de talento' },
    { id: 'A3', texto: 'Confidencialidad del código' },
    { id: 'A4', texto: 'Costos de IA sin gobernanza' },
    { id: 'A5', texto: 'Regulación de la IA' },
  ],
  estrategias: [
    { cruce: 'F1-O1', texto: 'Claude Code en todos los equipos de desarrollo y QA' },
    { cruce: 'D1-O1', texto: 'Projects de Claude por cliente (base de conocimiento)' },
    { cruce: 'D5-O1', texto: 'Protocolo de onboarding/handoff asistido por IA' },
    { cruce: 'D7-O1', texto: 'Memoria organizacional del company builder' },
    { cruce: 'F1-O3', texto: 'Auditoría técnica automatizada como filtro de inversión' },
  ],
};

export interface CmiPerspectiva {
  id: 'financiera' | 'cliente' | 'procesos' | 'aprendizaje';
  titulo: string;
  items: string[];
}

export interface CmiIndicador {
  nombre: string;
  meta: string;
  metaValor?: number;
}

export interface Cmi {
  perspectivas: CmiPerspectiva[];
  indicadores: CmiIndicador[];
}

export const CMI: Cmi = {
  perspectivas: [
    {
      id: 'financiera',
      titulo: 'Financiera',
      items: [
        'Optimizar la estructura de costos de delivery',
        'Incrementar el margen por proyecto',
        'Mejorar la efectividad de la asignación de capital',
      ],
    },
    {
      id: 'cliente',
      titulo: 'Cliente',
      items: [
        'Reducir los tiempos de entrega a las startups cliente',
        'Garantizar satisfacción y transparencia',
        'Fidelizar el portafolio de clientes',
      ],
    },
    {
      id: 'procesos',
      titulo: 'Procesos internos',
      items: [
        'Integrar Claude Code en el ciclo de desarrollo y QA',
        'Automatizar documentación y reportes',
        'Asegurar la continuidad del conocimiento (onboarding/handoff)',
        'Estandarizar el análisis de inversión + auditoría técnica',
      ],
    },
    {
      id: 'aprendizaje',
      titulo: 'Aprendizaje y crecimiento',
      items: [
        'Capacitar al personal en ingeniería asistida por IA',
        'Cultura de adopción responsable · Políticas de uso seguro',
        'Capitalizar la memoria organizacional (desde 2017)',
      ],
    },
  ],
  // Son METAS del plan, no resultados medidos: el plan aún no se ejecuta.
  // La UI debe mostrar la meta como marcador objetivo, nunca un "actual" inventado.
  indicadores: [
    { nombre: 'Lead time de entrega', meta: '< 10 días' },
    { nombre: 'Onboarding en rotaciones', meta: '< 5 días' },
    { nombre: '% código con revisión IA', meta: '> 80%', metaValor: 80 },
    { nombre: '% repos con CLAUDE.md al día', meta: '> 90%', metaValor: 90 },
    { nombre: 'Tiempo de due diligence', meta: '< 15 días' },
    { nombre: '% inversiones con auditoría', meta: '100%', metaValor: 100 },
  ],
};

export interface MapaNodo {
  id: string;
  label: string;
}

export interface MapaLayer {
  id: string;
  titulo: string;
  nodos: MapaNodo[];
}

export interface MapaConexion {
  from: string;
  to: string;
}

export interface Mapa {
  layers: MapaLayer[];
  conexiones: MapaConexion[];
}

export const MAPA: Mapa = {
  layers: [
    {
      id: 'accionista',
      titulo: 'Valor para el accionista',
      nodos: [{ id: 'valor', label: 'Valor para el accionista' }],
    },
    {
      id: 'financiera',
      titulo: 'Financiera',
      nodos: [
        { id: 'costos', label: 'Costos ↓' },
        { id: 'margen', label: 'Margen ↑' },
        { id: 'capital', label: 'Capital efectivo ↑' },
      ],
    },
    {
      id: 'cliente',
      titulo: 'Cliente',
      nodos: [
        { id: 'entregas', label: 'Entregas rápidas' },
        { id: 'satisfaccion', label: 'Satisfacción' },
        { id: 'fidelizacion', label: 'Fidelización' },
      ],
    },
    {
      id: 'procesos',
      titulo: 'Procesos internos',
      nodos: [
        { id: 'claudecode', label: 'Claude Code' },
        { id: 'docsauto', label: 'Documentación automática' },
        { id: 'continuidad', label: 'Continuidad del conocimiento' },
        { id: 'auditoria', label: 'Auditoría IA' },
      ],
    },
    {
      id: 'aprendizaje',
      titulo: 'Aprendizaje y crecimiento',
      nodos: [
        { id: 'capacitacion', label: 'Capacitación' },
        { id: 'usoresponsable', label: 'Uso responsable' },
        { id: 'memoriaorg', label: 'Memoria organizacional' },
      ],
    },
  ],
  // Interpretación visual de la cadena causa→efecto que describe el plan
  // (el ASCII original solo alineaba columnas, no codificaba pares exactos).
  // Revisar contra el documento de tesis antes de la defensa.
  conexiones: [
    { from: 'capacitacion', to: 'claudecode' },
    { from: 'capacitacion', to: 'continuidad' },
    { from: 'usoresponsable', to: 'auditoria' },
    { from: 'memoriaorg', to: 'continuidad' },
    { from: 'memoriaorg', to: 'docsauto' },
    { from: 'claudecode', to: 'entregas' },
    { from: 'claudecode', to: 'satisfaccion' },
    { from: 'docsauto', to: 'satisfaccion' },
    { from: 'continuidad', to: 'entregas' },
    { from: 'continuidad', to: 'fidelizacion' },
    { from: 'auditoria', to: 'fidelizacion' },
    { from: 'auditoria', to: 'capital' },
    { from: 'entregas', to: 'costos' },
    { from: 'entregas', to: 'margen' },
    { from: 'satisfaccion', to: 'margen' },
    { from: 'fidelizacion', to: 'capital' },
    { from: 'costos', to: 'valor' },
    { from: 'margen', to: 'valor' },
    { from: 'capital', to: 'valor' },
  ],
};

export interface PlanPaso {
  texto: string;
  nota?: string;
  detalle?: string;
  destacado?: boolean;
}

export interface PlanIndicador {
  nombre: string;
  meta: string;
}

export interface PlanActuacion {
  id: string;
  titulo: string;
  lineaEstrategica: string;
  enunciado: string;
  periodo: string;
  objetivo: string;
  equipoResponsable: string[];
  pasos: PlanPaso[];
  recursos: string[];
  indicadores: PlanIndicador[];
}

export const PLANES: Record<string, PlanActuacion> = {
  '1': {
    id: '1',
    titulo: 'Procesos internos',
    lineaEstrategica: 'Procesos Internos',
    enunciado:
      'Implantar Claude Code y la revisión de código asistida por IA en el ciclo de desarrollo y aseguramiento de la calidad de todos los equipos de proyectos.',
    periodo: 'ene–dic 2027',
    objetivo: 'Implantar Claude Code y la revisión asistida por IA en desarrollo y QA.',
    equipoResponsable: [
      'CTO',
      'Operation and Project Management',
      'Desarrollo (Frontend, Backend/Blockchain, Android, iOS, XR Games)',
      'QA',
      'Infraestructura',
      'Security and Automation',
    ],
    pasos: [
      { texto: 'Diagnóstico + proyecto piloto (Frontend) con métricas de línea base' },
      { texto: 'Licencias y configuración segura (Security and Automation)' },
      { texto: 'CLAUDE.md estándar en TODOS los repositorios activos' },
      { texto: 'Despliegue por fases: Backend/Blockchain → Android → iOS → XR → QA' },
      { texto: 'Primera revisión de código con IA en el pipeline CI/CD' },
      { texto: 'Casos y datos de prueba generados desde los criterios de aceptación' },
    ],
    recursos: [
      'Licencias empresariales de Claude (Claude Code y API), gestionadas por Infraestructura',
      'Horas de Security and Automation para configuración segura y gobernanza del consumo',
      'Equipos de cómputo y repositorios existentes — no se requiere infraestructura adicional',
    ],
    indicadores: [
      { nombre: '% código con revisión IA', meta: '> 80%' },
      { nombre: '% repos con CLAUDE.md', meta: '> 90%' },
    ],
  },
  '2': {
    id: '2',
    titulo: 'Aprendizaje y crecimiento',
    lineaEstrategica: 'Aprendizaje y Crecimiento',
    enunciado:
      'Ejecutar el programa de capacitación del personal en ingeniería asistida por IA y establecer la política de uso seguro y confidencialidad.',
    periodo: 'ene–dic 2027',
    objetivo: 'Capacitación en IA + política de uso seguro y confidencialidad.',
    equipoResponsable: [
      'Personal Development',
      'Recruitment',
      'Security and Automation',
      'Chief of Staff',
      'Todo el personal (participación)',
    ],
    pasos: [
      { texto: 'Diagnóstico de competencias en IA' },
      { texto: 'Política de uso seguro: qué datos sí/no, revisión humana obligatoria' },
      { texto: 'Programa por roles: prompting · Claude Code · Projects · análisis' },
      { texto: 'Cohortes de 2 horas por área (presencial + videoconferencia)' },
      { texto: 'Certificación interna y evaluación de adopción' },
      { texto: 'Retroalimentar y actualizar el programa con las lecciones aprendidas' },
    ],
    recursos: [
      'Expositores internos (líderes técnicos) y documentación oficial de Anthropic',
      'Plataforma de formación, salas de reuniones, equipos multimedia y videoconferencia',
      'Certificados, encuestas de evaluación y material de estudio',
    ],
    indicadores: [
      { nombre: '% empleados certificados', meta: '> 80%' },
      { nombre: 'Horas por persona', meta: '> 20' },
    ],
  },
  '3': {
    id: '3',
    titulo: 'Cliente',
    lineaEstrategica: 'Cliente',
    enunciado:
      'Automatizar la documentación y la comunicación con las startups cliente, y asegurar la continuidad del conocimiento ante rotaciones de personal.',
    periodo: 'ene–dic 2027',
    objetivo: 'Documentación automatizada + continuidad del conocimiento.',
    equipoResponsable: [
      'Operation and Project Management',
      'Project Managers',
      'Business Analysts',
      'Service Desk',
      'Líderes técnicos de cada proyecto',
    ],
    pasos: [
      { texto: 'Plantillas de reportes, minutas e historias de usuario' },
      { texto: 'Un Project de Claude por cliente (PRDs, minutas, decisiones)' },
      { texto: 'Protocolo de HANDOFF: quien sale genera el documento de entrega' },
      {
        texto:
          'Protocolo de ONBOARDING: quien entra usa Claude Code sobre el repo y el Project del cliente',
        nota: 'esto lo vamos a demostrar en vivo',
        destacado: true,
      },
      { texto: 'Memoria organizacional: indexar proyectos y startups desde 2017' },
      { texto: 'Reportes semanales automáticos + encuestas de satisfacción' },
    ],
    recursos: [
      'Projects de claude.ai por cliente, administrados por el PM de cada proyecto',
      'Horas de PM/BA para la curaduría inicial de las bases de conocimiento',
      'Soporte del Service Desk para accesos y operación diaria',
    ],
    indicadores: [
      { nombre: 'Onboarding', meta: '< 5 días' },
      { nombre: 'Satisfacción', meta: '> 85%' },
    ],
  },
  '4': {
    id: '4',
    titulo: 'Financiera',
    lineaEstrategica: 'Financiera',
    enunciado:
      'Implantar el análisis de inversión asistido por Claude en el Executive Committee, incorporando la auditoría técnica automatizada del código como filtro de inversión (modelo company builder).',
    periodo: 'ene–dic 2027',
    objetivo: 'Análisis de inversión asistido + auditoría técnica automatizada.',
    equipoResponsable: [
      'Executive Committee',
      'CEO',
      'Chief Commercial Officer',
      'Sales',
      'Chief of Staff',
    ],
    pasos: [
      { texto: 'Línea base del proceso de due diligence actual' },
      { texto: 'Un Project de Claude por startup candidata + portafolio' },
      { texto: 'Protocolo de análisis: riesgos, métricas, comparativas' },
      {
        texto:
          'AUDITORÍA TÉCNICA: Claude Code analiza el repositorio real de la startup (deuda técnica, calidad, escalabilidad, seguridad)',
        detalle: 'el comité evalúa el activo tecnológico, no solo el pitch deck',
        destacado: true,
      },
      { texto: 'La IA asiste, el comité DECIDE.' },
      { texto: 'Evaluar la efectividad de la asignación de capital y ajustar el protocolo' },
    ],
    recursos: [
      'Licencias de Claude para el comité y el área comercial',
      'Horas del Chief of Staff para la administración de los Projects de inversión',
      'Documentación de due diligence existente — no se requiere infraestructura adicional',
    ],
    indicadores: [
      { nombre: 'Due diligence', meta: '< 15 días' },
      { nombre: '% inversiones con auditoría', meta: '100%' },
    ],
  },
};

export interface Poll {
  id: string;
  pregunta: string;
  opciones: string[];
}

export const POLLS: Record<string, Poll> = {
  '1': {
    id: '1',
    pregunta: '¿Cuál crees que es la debilidad más grave de una empresa de software?',
    opciones: [
      'Pierde conocimiento cuando rota gente',
      'Documentación desactualizada',
      'Estimaciones "a ojo"',
      'QA lento y repetitivo',
    ],
  },
  '2': {
    id: '2',
    pregunta:
      'FinApp: 50.000 usuarios, crece 20% mensual, busca $500K. Solo viste el pitch deck. ¿Invertirías?',
    opciones: ['Sí, invierto', 'No invierto'],
  },
};

// Respaldo estático si la API no responde (la exposición nunca se cae)
export const FALLBACKS = {
  onboard: `[modo respaldo — sin conexión con la API]
La autenticación del backend está en src/auth: el controlador expone
POST /auth/register y /auth/login (auth.controller.ts), el servicio
valida credenciales con bcrypt y firma el JWT (auth.service.ts), y la
estrategia JWT (strategies/jwt.strategies.ts) valida el token en cada
petición protegida con los guards de roles.`,
  audit: `[modo respaldo — sin conexión con la API]
Hallazgos típicos del análisis: JWT sin expiración corta configurada,
validaciones de DTO incompletas en productos, ausencia de pruebas
automatizadas, y manejo de errores genérico en los servicios. En
AndesCode, este informe acompañaría al análisis financiero del comité.`,
  ask: `[modo respaldo — sin conexión con la API]
Consulta el documento del Plan Estratégico: la respuesta está en las
secciones de DOFA, planes de actuación o fichas de indicadores.`,
};
