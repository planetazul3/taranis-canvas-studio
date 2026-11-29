import { AiInventoryRow, GovernanceRiskRow, JurisdictionRule } from "./types";

export const GOVERNANCE_POLICY_META = {
  title: "Política Corporativa de Uso Responsable de Inteligencia Artificial",
  stage: "Ruta 0 · Etapa 3 · ONE AI for Business G11",
  version: "1.0 · Borrador para aprobación",
  date: "28 de noviembre de 2026",
  status: "Documento de política propuesto; no aprobado ni implementado.",
  proposedOwner:
    "Dirección General, con administración operativa por Finanzas, TI/Seguridad y responsable de protección de datos.",
  disclaimer:
    "Este marco consolida controles preventivos propuestos para el Challenge. NO acredita cumplimiento legal certificado, aprobación ejecutiva, auditoría realizada ni despliegue técnico en producción.",
};

export const POLICY_PRINCIPLES = [
  {
    name: "Finalidad y necesidad",
    description:
      "Utilizar IA solo para un propósito de negocio definido y con los datos mínimos necesarios.",
  },
  {
    name: "Legalidad y privacidad",
    description:
      "Respetar el marco de protección de datos personales aplicable (LGPD como marco primario en Brasil; otras jurisdicciones según nexo jurídico) y obligaciones contractuales.",
  },
  {
    name: "Supervisión humana",
    description:
      "Una persona competente conserva la autoridad y responsabilidad de revisar, decidir y responder por resultados de impacto material.",
  },
  {
    name: "Transparencia y trazabilidad",
    description:
      "Registrar herramienta, versión, finalidad, datos, responsables, decisiones, revisiones y cambios relevantes.",
  },
  {
    name: "Calidad y seguridad",
    description:
      "Verificar fuentes, exactitud, integridad, mínimo privilegio, cifrado, logs protegidos y resiliencia.",
  },
  {
    name: "Equidad y no discriminación",
    description:
      "Evaluar errores diferenciales, excluir atributos sensibles y proxies no justificados, y ofrecer explicación suficiente.",
  },
  {
    name: "Proporcionalidad",
    description:
      "El nivel de control aumenta con la sensibilidad de los datos y el impacto financiero/operativo potencial.",
  },
  {
    name: "Propiedad intelectual",
    description:
      "Respetar licencias, derechos de autor, secretos empresariales y obligaciones de confidencialidad.",
  },
];

export const MANDATORY_AUTONOMY_LIMITS = [
  {
    scope: "Transversal",
    prohibition:
      "Política interna propuesta: Taranis Black no delegará a sistemas de IA la aprobación o rechazo autónomo de créditos. Esta restricción constituye un control interno de gobernanza. El artículo 20 de la LGPD contempla el derecho a solicitar revisión de decisiones tomadas únicamente mediante tratamiento automatizado que afecten los intereses del titular, incluida la definición de perfil personal, profesional, de consumo y de crédito. La aplicabilidad está condicionada a la naturaleza de los datos, los titulares y el tratamiento.",
    permittedRole:
      "Extraer datos documentales (OCR), detectar faltantes o inconsistencias, resumir expedientes con cita de fuentes.",
  },
  {
    scope: "R0-CAN-01 · Conciliación",
    prohibition:
      "La IA no puede contabilizar asientos, modificar libros, cerrar períodos, cambiar maestros ni ejecutar pagos autónomos.",
    permittedRole:
      "Sugerir emparejamientos tras capa determinística, detectar anomalías y priorizar cola de excepciones para el Controller.",
  },
  {
    scope: "R0-CAN-02 · Morosidad B2B",
    prohibition:
      "La IA no puede bloquear clientes, modificar límites de crédito, declarar incobrabilidad, registrar provisiones ni iniciar acciones legales.",
    permittedRole:
      "Apoyar análisis descriptivo/aging determinístico, resumir historial autorizado y ordenar prioridades de revisión humana.",
  },
  {
    scope: "R0-CAN-03 · Crédito B2B",
    prohibition:
      "La IA no puede decidir solvencia, fijar límites, autorizar excepciones ni liberar pedidos por autoridad propia.",
    permittedRole:
      "Validar completitud documental al ingreso, extraer campos de propuestas PDF y alertar sobre SLA próximo a vencer.",
  },
];

export const DATA_CLASSIFICATION_RULES = [
  {
    level: "Pública",
    examples: "Catálogo público aprobado, información corporativa divulgada oficialmente.",
    aiRule: "Permitida en herramientas autorizadas, verificando derechos y exactitud.",
  },
  {
    level: "Interna",
    examples: "Procedimientos no sensibles, plantillas internas, información operativa general.",
    aiRule: "Solo en herramientas corporativas autorizadas con control de acceso.",
  },
  {
    level: "Confidencial / Personal",
    examples:
      "Estados financieros no públicos, cartera B2B, consultas Serasa, facturas/boletos, datos de representantes o garantes.",
    aiRule:
      "Prohibido cargar en IA pública o no aprobada. En diseño y pruebas usar datos sintéticos o anonimizados (seudonimización ≠ anonimización).",
  },
];

export const GOVERNANCE_RISKS: GovernanceRiskRow[] = [
  {
    id: "GOV-01",
    scope: "Todos",
    risk: "Exposición de datos personales/confidenciales",
    cause: "Carga en IA pública o proveedor no aprobado",
    potentialImpact: "Privacidad, sanciones, reputación, secreto comercial",
    likelihood: 4,
    impact: 5,
    inherentLevel: 20,
    preventiveControl:
      "Clasificación, minimización, herramientas aprobadas, capacitación y bloqueo contractual/técnico",
    detectiveControl: "Logs, DLP si existe, auditoría de uso, canal de incidentes",
    proposedOwner: "Privacidad + Seguridad",
    residualRisk: "Por evaluar",
    requiredEvidence: "Inventario de herramientas, permisos, registros, contratos",
    status: "Abierto",
  },
  {
    id: "GOV-02",
    scope: "Crédito B2B",
    risk: "Decisión crediticia automatizada o sesgada",
    cause: "Uso de scoring opaco, datos incorrectos o proxies",
    potentialImpact: "Daño a clientes, discriminación, pérdida financiera, litigios",
    likelihood: 3,
    impact: 5,
    inherentLevel: 15,
    preventiveControl:
      "IA solo como apoyo; política y criterios aprobados; datos pertinentes; revisión humana",
    detectiveControl: "Muestreo de decisiones, motivos, quejas, análisis de errores por segmento",
    proposedOwner: "Jefe Crédito + Jurídica",
    residualRisk: "Por evaluar",
    requiredEvidence: "Matriz de criterios, logs, muestras, actas de revisión",
    status: "Abierto",
  },
  {
    id: "GOV-03",
    scope: "Conciliación",
    risk: "Asiento o ajuste incorrecto",
    cause: "Emparejamiento falso, OCR defectuoso o alucinación",
    potentialImpact: "Estados financieros erróneos, auditoría, fraude, pérdidas",
    likelihood: 3,
    impact: 5,
    inherentLevel: 15,
    preventiveControl:
      "Modo sugerencia; reglas determinísticas; segregación; prohibir escritura autónoma",
    detectiveControl: "Conciliación de muestra, doble aprobación, bitácora y reversión",
    proposedOwner: "Controller",
    residualRisk: "Por evaluar",
    requiredEvidence: "Muestra auditada, reglas versionadas, logs",
    status: "Abierto",
  },
  {
    id: "GOV-04",
    scope: "Morosidad",
    risk: "Perfil o priorización injusta",
    cause: "Datos históricos incompletos, sesgos o disputas no identificadas",
    potentialImpact: "Trato injusto, decisiones erradas, daño reputacional",
    likelihood: 3,
    impact: 4,
    inherentLevel: 12,
    preventiveControl:
      "Validar calidad y pertinencia; excluir variables no justificadas; explicar criterios",
    detectiveControl: "Análisis de falsos positivos/negativos y revisión de casos disputados",
    proposedOwner: "Cobranza + Privacidad",
    residualRisk: "Por evaluar",
    requiredEvidence: "Ficha de datos, validación por segmento, reclamos",
    status: "Abierto",
  },
  {
    id: "GOV-05",
    scope: "Todos",
    risk: "Alucinación o salida no sustentada",
    cause: "Uso sin verificación de cifras, fuentes o normas",
    potentialImpact: "Decisiones erradas y comunicaciones engañosas",
    likelihood: 4,
    impact: 4,
    inherentLevel: 16,
    preventiveControl: "Citación de fuente, límites del modelo, prompts aprobados y formación",
    detectiveControl: "Revisión humana, muestreo de calidad, registro de correcciones",
    proposedOwner: "Dueño del proceso",
    residualRisk: "Por evaluar",
    requiredEvidence: "Checklist de revisión, muestras, tasa de corrección",
    status: "Abierto",
  },
  {
    id: "GOV-06",
    scope: "Todos",
    risk: "Uso indebido de propiedad intelectual",
    cause: "Entradas/salidas con material protegido o secretos de terceros",
    potentialImpact: "Reclamaciones, litigios, pérdida de confianza",
    likelihood: 3,
    impact: 4,
    inherentLevel: 12,
    preventiveControl:
      "Revisión de licencias, política de fuentes, prohibición de subir obras/secretos sin permiso",
    detectiveControl: "Revisión previa a publicación y canal de consulta",
    proposedOwner: "Jurídica + Marketing/TI",
    residualRisk: "Por evaluar",
    requiredEvidence: "Fuentes, licencias, aprobaciones",
    status: "Abierto",
  },
  {
    id: "GOV-07",
    scope: "Todos",
    risk: "Proveedor/transferencia no conforme",
    cause: "Datos tratados por subencargado o fuera del país sin evaluación",
    potentialImpact: "Incumplimiento de privacidad/contratos y pérdida de control",
    likelihood: 3,
    impact: 5,
    inherentLevel: 15,
    preventiveControl:
      "Due diligence, contrato, finalidad, ubicación, subprocesadores y cláusulas",
    detectiveControl: "Revisión periódica, auditoría de proveedor y evaluación de cambios",
    proposedOwner: "Compras + Jurídica + Privacidad",
    residualRisk: "Por evaluar",
    requiredEvidence: "DPA/contrato, lista subprocesadores, ubicación",
    status: "Abierto",
  },
  {
    id: "GOV-08",
    scope: "Todos",
    risk: "Agente ejecuta acción no autorizada",
    cause: "Permisos excesivos o prompt injection desde documento externo",
    potentialImpact: "Pagos, cambios, borrado o comunicaciones no autorizadas",
    likelihood: 3,
    impact: 5,
    inherentLevel: 15,
    preventiveControl:
      "Mínimo privilegio, modo lectura, sandbox, aprobación explícita para escritura",
    detectiveControl: "Alertas, logs, pruebas de abuso, botón de parada y revocación",
    proposedOwner: "TI / Seguridad",
    residualRisk: "Por evaluar",
    requiredEvidence: "Matriz de permisos, pruebas, bitácora",
    status: "Abierto",
  },
  {
    id: "GOV-09",
    scope: "Todos",
    risk: "Falta de trazabilidad y responsabilidad",
    cause: "No se registra modelo, versión, prompt, datos o revisor",
    potentialImpact: "Imposibilidad de auditar o corregir",
    likelihood: 4,
    impact: 4,
    inherentLevel: 16,
    preventiveControl: "Inventario, versionado, logging y asignación de dueño",
    detectiveControl: "Auditoría trimestral de expedientes y decisiones",
    proposedOwner: "Control Interno",
    residualRisk: "Por evaluar",
    requiredEvidence: "Registro de sistemas, logs, actas",
    status: "Abierto",
  },
  {
    id: "GOV-10",
    scope: "Todos",
    risk: "Incidente no contenido oportunamente",
    cause: "Usuarios no conocen canal o no preservan evidencia",
    potentialImpact: "Amplificación de fuga/daño y falta de reporte oportuno",
    likelihood: 3,
    impact: 5,
    inherentLevel: 15,
    preventiveControl: "Procedimiento, formación y responsables suplentes",
    detectiveControl: "Simulacros, revisión de incidentes y tiempos de respuesta",
    proposedOwner: "Seguridad + Privacidad",
    residualRisk: "Por evaluar",
    requiredEvidence: "Runbook, simulacro, registro de incidentes",
    status: "Abierto",
  },
];

export const AI_INVENTORY: AiInventoryRow[] = [
  {
    id: "AI-01",
    canvasCode: "R0-CAN-03",
    systemName: "Extracción de documentos para crédito B2B",
    purpose: "Extraer campos y detectar faltantes en propuestas",
    businessOwner: "Crédito + Comercial",
    providerModel: "Por seleccionar",
    inputData: "Propuesta, datos de cliente y dirección",
    dataCategory: "Confidencial; puede contener datos personales",
    affectedUsers: "Clientes B2B, analistas y Comercial",
    proposedRiskLevel: "Alto (prudencial interno)",
    supportedDecision: "Preparar expediente; no aprobar crédito",
    humanReview: "Analista valida; autoridad decide",
    integrationsPermissions: "ERP/Serasa solo por acceso autorizado; sin escritura",
    approvalStatus: "No aprobado — diseño",
    reviewDate: "Pendiente",
  },
  {
    id: "AI-02",
    canvasCode: "R0-CAN-01",
    systemName: "Conciliación financiera asistida",
    purpose: "Sugerir emparejamientos y anomalías",
    businessOwner: "Controller",
    providerModel: "Por seleccionar",
    inputData: "Extractos, facturas, cuentas y documentos",
    dataCategory: "Confidencial; datos personales incidentales posibles",
    affectedUsers: "Finanzas, auditoría y proveedores",
    proposedRiskLevel: "Alto (prudencial interno)",
    supportedDecision: "Sugerencias de conciliación; no contabilizar",
    humanReview: "Controller valida cada ajuste",
    integrationsPermissions: "ERP sin API; exportación autorizada; modo lectura",
    approvalStatus: "No aprobado — diseño",
    reviewDate: "Pendiente",
  },
  {
    id: "AI-03",
    canvasCode: "R0-CAN-02",
    systemName: "Aging y priorización de cobranza",
    purpose: "Segmentar cartera y ordenar revisión",
    businessOwner: "Jefatura de Cobranza",
    providerModel: "Por seleccionar",
    inputData: "Facturas, vencimientos, pagos, disputas y gestiones",
    dataCategory: "Confidencial; datos personales según titular",
    affectedUsers: "Clientes, garantes y Cobranza",
    proposedRiskLevel: "Alto (prudencial interno)",
    supportedDecision: "Priorizar revisión; no declarar incobrable ni bloquear",
    humanReview: "Analista revisa; autoridad decide",
    integrationsPermissions: "Fuentes de cartera; permisos por rol",
    approvalStatus: "No aprobado — diagnóstico",
    reviewDate: "Pendiente",
  },
];

export const JURISDICTION_MATRIX: JurisdictionRule[] = [
  {
    id: "jur-br",
    jurisdiction: "Brasil (Ámbito primario del Mock Kit)",
    framework: "LGPD (Lei 13.709/2018) y Resolução ANPD 19/2024",
    applicabilityScope: "Marco nacional principal cuando el tratamiento cae en ámbito territorial brasileño (art. 3).",
    statusNote: "Vigente y aplicable al escenario del Mock Kit (incluye Serasa y NF-e).",
    keyObligations: [
      "Principios de finalidad, adecuación, necesidad y transparencia (art. 6) y derechos de titulares (arts. 17–22).",
      "Art. 20 LGPD: revisión humana de decisiones únicamente automatizadas que afecten intereses, incluido perfil crediticio.",
      "Transferencias internacionales (arts. 33–36 y Res. ANPD 19/2024): evaluar nube/LLM, región de datos y subprocesadores.",
      "Distinguir datos de persona jurídica vs. datos personales de representantes, contactos, empresarios individuales y garantes.",
      "Nota legislativa: PL 2338/2023 sigue siendo proyecto pendiente al corte; PBIA 2024–2028 es plan de política pública, no ley privada.",
    ],
    officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm",
  },
  {
    id: "jur-eu",
    jurisdiction: "Unión Europea (Solo si hay nexo territorial o uso de output)",
    framework: "Reglamento (UE) 2024/1689 (AI Act) y GDPR (UE) 2016/679",
    applicabilityScope:
      "Se activa únicamente por establecimiento en la UE, oferta/monitorización a personas en la UE (GDPR art. 3), o si proveedores/deployers/outputs operan o se usan en la UE (AI Act art. 2).",
    statusNote: "Aplicabilidad condicionada; no extrapolar automáticamente a crédito B2B de persona jurídica.",
    keyObligations: [
      "Anexo III del AI Act clasifica como alto riesgo el scoring crediticio / solvencia de personas naturales; no equiparar automáticamente a personas jurídicas B2B.",
      "Verificar calendario progresivo de entrada en vigor del AI Act y texto consolidado al momento de desplegar.",
      "Documentar evaluación de nexo antes de aplicar obligaciones extraterritoriales.",
    ],
    officialUrl: "https://eur-lex.europa.eu/eli/reg/2024/1689",
  },
  {
    id: "jur-co",
    jurisdiction: "Colombia (Solo si el tratamiento recae en ámbito colombiano)",
    framework: "Ley 1581/2012, Decreto 1074/2015, Ley 1266/2008 y Sentencia C-212/2026",
    applicabilityScope:
      "Aplica únicamente si el tratamiento cae en ámbito territorial colombiano; la residencia del consultor no activa por sí sola la ley colombiana sobre el Mock Kit brasileño.",
    statusNote: "Marco corporativo preventivo de referencia; no existe regulación integral general vigente de IA en Colombia.",
    keyObligations: [
      "Ley 1581/2012 y Decreto 1074/2015 para datos personales generales; Ley 1266/2008 para información financiera y crediticia de personas naturales.",
      "Sentencia C-212 de 2026 confirma ausencia de ley integral vinculante de IA; identifica Ley 2502 de 2025 (agravante por fraude de identidad con IA).",
      "Los proyectos de ley radicados en 2026 siguen siendo proyectos, no leyes vigentes.",
    ],
    officialUrl: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
  },
  {
    id: "jur-int",
    jurisdiction: "Marcos internacionales voluntarios (Referencia técnica)",
    framework: "OECD AI Principles, UNESCO (2021), NIST AI RMF 1.0 e ISO/IEC 42001:2023",
    applicabilityScope: "Referencias voluntarias de arquitectura, gestión de riesgos y gobernanza; no son leyes por sí solas.",
    statusNote: "Adoptados como guía de diseño (GOVERN, MAP, MEASURE, MANAGE) sin afirmar certificación.",
    keyObligations: [
      "NIST AI RMF 1.0: estructurar funciones GOVERN, MAP, MEASURE y MANAGE en cada piloto.",
      "ISO/IEC 42001:2023: trazabilidad de sistema de gestión de IA (sin declarar certificación obtenida).",
      "OECD y UNESCO: explicabilidad, equidad y rendición de cuentas humana.",
    ],
    officialUrl: "https://www.nist.gov/itl/ai-risk-management-framework",
  },
];

export const GOVERNANCE_PENDING_VALIDATIONS = [
  "Aprobación formal de la Política Corporativa de IA Responsable por la Dirección General.",
  "Designación efectiva del Responsable de Protección de Datos (DPO/Encargado) y constitución del Comité de IA.",
  "Revisión por Jurídica/Compliance sobre bases legales, contratos DPA, subprocesadores, transferencias internacionales y alcance de Serasa.",
  "Confirmación de proveedores, modelos LLM/OCR, regiones de almacenamiento, retención y cláusulas de no entrenamiento.",
  "Aprobación de arquitectura técnica, segregación de funciones y matriz de permisos en modo lectura para ERP.",
  "Validación del inventario de sistemas (AI-01, AI-02, AI-03) y registro de riesgos (GOV-01..GOV-10) con dueños reales.",
];
