import { CanvasDocument } from "./types";

export const PROJECT_META = {
  company: "Taranis Black",
  product: "AI Canvas Studio",
  program: "Challenge ONE AI for Business G11 · Alura Latam",
  track: "Ruta 4 — IA para Finanzas y Operaciones",
  stage: "Ruta 0 — Etapa 1: AI Canvas e identificación de oportunidades",
  cutoffDate: "28 de noviembre de 2026",
  overallStatus: "Diseño documental propuesto · Pendiente de validación organizacional",
  executiveDescription:
    "Plataforma de análisis estratégico y trazabilidad documental para los tres casos de uso de IA de Taranis Black en Finanzas y Operaciones (Conciliación financiera, Riesgo de morosidad B2B y Aprobación de crédito B2B), estructurados bajo los siete bloques originales del framework StartSe AI Canvas con estricta separación entre datos verificados del Mock Kit, cálculos derivados, hipótesis, propuestas y elementos por confirmar.",
};

export const CANVASES: CanvasDocument[] = [
  {
    code: "R0-CAN-01",
    slug: "r0-can-01",
    title: "Conciliación financiera asistida y control de excepciones",
    shortTitle: "Conciliación financiera asistida",
    subtitle: "Documento de diseño de caso de uso de inteligencia artificial",
    organization: "Taranis Black",
    program: "ONE AI for Business G11 · Ruta 4 — Finanzas y Operaciones",
    version: "1.0 — Versión final documental",
    date: "28 de noviembre de 2026",
    documentStatus: "Diseño propuesto · Pendiente de validación organizacional",
    priorityOrder: 2,
    qualitativeScores: {
      impact: 4.35,
      effort: 3.7,
      decision: "2 — Frente fundacional en paralelo",
      scoreNote:
        "Puntuación cualitativa ponderada (escala 1–5) documentada en R0_Etapa2_Priorizacion_y_Gestion_del_Cambio.md; no es medición estadística, costo ni resultado de piloto.",
    },
    headlineMetric: {
      label: "Duración del cierre contable",
      current: "7 días laborables",
      target: "≤2 días laborables",
      context: "Diferencia de 5 días; impacto anual estimado de USD 180.000 en horas extra y auditorías (Mock Kit).",
      classification: "dato_documentado",
    },
    executiveSummary:
      "Se propone rediseñar el proceso de conciliación financiera mediante una solución híbrida: primero normalización de archivos y reglas determinísticas; después, como apoyo acotado, OCR/IA documental para extraer datos de soportes y detección de anomalías para priorizar partidas que requieren revisión. El objetivo operativo es reducir el cierre contable reportado de 7 a 2 días laborables, sin comprometer la integridad de los registros ni delegar decisiones contables a un modelo. La IA no contabiliza, no modifica libros, no autoriza pagos y no cierra períodos. Las excepciones y los ajustes permanecen bajo revisión de analistas y aprobación del Controller.",
    aiType: "Híbrida: Normalización determinística + OCR / IA documental + Detección de anomalías (apoyo acotado)",
    blocks: [
      {
        blockNumber: 1,
        blockKey: "problema",
        titleEs: "1. Problema",
        titleOriginalPt: "Problema",
        summary:
          "Conciliación manual entre tres hojas locales no sincronizadas y un ERP legado sin API, con cierre contable de 7 días laborables frente a una meta de 2 días.",
        items: [
          {
            id: "c1-p1",
            text: "El equipo financiero realiza conciliaciones y actividades de cierre con intercambio manual de información entre hojas locales y un ERP legado.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf · p. 1 / SIPOC",
          },
          {
            id: "c1-p2",
            text: "El cierre contable reportado tarda 7 días laborables frente a una meta de 2 días (retraso de 5 días laborables).",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Cuellos_de_botella_y_costos",
          },
          {
            id: "c1-p3",
            text: "El SIPOC identifica tres hojas locales no sincronizadas (control de crédito, precios y fletes) y un ERP legado sin API.",
            classification: "dato_documentado",
            sourceRef: "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
          },
          {
            id: "c1-p4",
            text: "El archivo financiero estima un impacto anual de USD 180.000 asociado a horas extra y auditorías. Esta cifra es un impacto reportado por el Mock Kit, no un ahorro garantizado ni un beneficio atribuible automáticamente a la solución.",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Cuellos_de_botella_y_costos",
            note: "No presentar como ahorro garantizado ni sumar sin conciliación contable.",
          },
          {
            id: "c1-p5",
            text: "El proceso contable detallado —incluidos los tipos de conciliación, reglas vigentes, calendario, segregación de funciones y puntos de aprobación— debe ser confirmado por Finanzas antes de cualquier piloto.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf · p. 1",
          },
        ],
      },
      {
        blockNumber: 2,
        blockKey: "indicadores",
        titleEs: "2. Indicadores de éxito",
        titleOriginalPt: "Indicadores de sucesso",
        summary:
          "KPI propuestos para medir duración del cierre, partidas conciliadas sin intervención y control de falsos positivos/negativos con definiciones aprobadas por Finanzas.",
        items: [
          {
            id: "c1-k1",
            text: "Los indicadores se medirán con definiciones aprobadas por Finanzas. Las metas propuestas no se considerarán resultados alcanzados hasta contar con una medición de piloto.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf · p. 1 & 3",
          },
          {
            id: "c1-k2",
            text: "Validación pendiente en Duración del cierre: definición formal de inicio y fin, calendario aplicable y exclusiones.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf · p. 3",
          },
        ],
        kpis: [
          {
            id: "c1-kpi-1",
            indicator: "Duración del cierre contable",
            currentBaseline: "7 días laborables",
            target: "≤2 días laborables",
            timeframe: "Primeros 90 días tras piloto validado (propuesto)",
            formula: "Fecha/hora de cierre aprobado menos fecha/hora de inicio formal del cierre, expresado en días laborables",
            source: "Calendario de cierre y bitácora del proceso",
            owner: "Controller / Finanzas (propuesto)",
            classification: "dato_documentado",
            pendingValidation: "Definición formal de inicio y fin, calendario aplicable y exclusiones",
          },
          {
            id: "c1-kpi-2",
            indicator: "Partidas conciliadas sin intervención",
            currentBaseline: "Por confirmar (el Mock Kit no aporta tasa)",
            target: "Definir tras medir piloto y aprobar criterios de calidad",
            timeframe: "Piloto de 4–8 semanas (propuesto)",
            formula: "Partidas conciliadas por reglas determinísticas sin ajuste manual / total de partidas del lote",
            source: "Bitácora de conciliación y muestra auditada",
            owner: "Controller + responsable de datos (propuesto)",
            classification: "por_confirmar",
          },
          {
            id: "c1-kpi-3",
            indicator: "Excepciones incorrectas (falsos positivos y falsos negativos)",
            currentBaseline: "Por confirmar",
            target: "Umbral aprobado por Finanzas antes de ampliar piloto",
            timeframe: "Durante el piloto (propuesto)",
            formula: "Conteo de excepciones mal clasificadas sobre muestra etiquetada",
            source: "Muestra etiquetada por analistas y bitácora",
            owner: "Finanzas y Riesgo (propuesto)",
            classification: "por_confirmar",
          },
        ],
        complementaryKpis:
          "Indicadores complementarios recomendados (líneas base y metas por confirmar): diferencias no resueltas al cierre, ajustes posteriores, retrabajo, tiempo activo del analista, tasa de documentos rechazados y porcentaje de partidas con trazabilidad completa.",
      },
      {
        blockNumber: 3,
        blockKey: "sin_ia",
        titleEs: "3. Cómo resolver SIN IA",
        titleOriginalPt: "Como resolver SEM AI",
        summary:
          "Línea base operativa en cinco pasos y estandarización determinística previa al uso de modelos de IA.",
        items: [
          {
            id: "c1-s1",
            text: "1. El analista recibe archivos operativos, extractos y soportes. Frecuencia, formatos y tiempos por archivo: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 3, p. 1",
          },
          {
            id: "c1-s2",
            text: "2. Consulta manualmente el ERP legado y compara la información con hojas locales de control de crédito, precios y fletes. El SIPOC confirma que las hojas no están sincronizadas; la secuencia contable específica requiere validación.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_01 · Sec. 3, p. 1",
          },
          {
            id: "c1-s3",
            text: "3. Identifica diferencias y solicita aclaraciones o correcciones por los canales actuales. Tiempos y responsables por actividad: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 3, p. 2",
          },
          {
            id: "c1-s4",
            text: "4. El responsable financiero revisa y autoriza ajustes. La matriz de atribuciones y la segregación exacta deben confirmarse.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 3, p. 2",
          },
          {
            id: "c1-s5",
            text: "5. Finanzas consolida el cierre. Línea base reportada: 7 días laborables frente a una meta de 2 días.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_01 · Sec. 3, p. 2",
          },
          {
            id: "c1-s6",
            text: "Antes de introducir IA: estandarizar plantillas, diccionario de datos y reglas determinísticas en un repositorio controlado con bitácora y doble aprobación.",
            classification: "propuesta",
            sourceRef: "01_Diagnostico_inicial_e_inventario.md · Sec. 7",
          },
        ],
      },
      {
        blockNumber: 4,
        blockKey: "con_ia",
        titleEs: "4. Cómo resolver CON IA",
        titleOriginalPt: "Como resolver COM AI",
        summary:
          "Arquitectura híbrida por capas: normalización y reglas determinísticas primero; OCR documental y detección de anomalías solo como apoyo con revisión humana obligatoria.",
        items: [
          {
            id: "c1-ia-note",
            text: "Todo el flujo objetivo representa un diseño propuesto pendiente de validación organizacional y pruebas de piloto.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 4, p. 2",
          },
        ],
        subgroups: [
          {
            heading: "Entradas",
            classification: "propuesta",
            points: [
              "Exportaciones del ERP obtenidas mediante un procedimiento autorizado.",
              "Hojas operativas de control de crédito, precios y fletes.",
              "Facturas, boletos, comprobantes y otros soportes estrictamente necesarios, con minimización de datos.",
            ],
          },
          {
            heading: "Tratamiento determinístico — Primera capa",
            classification: "propuesta",
            points: [
              "Validar estructura, tipos de dato, fechas, moneda, claves y duplicados.",
              "Normalizar catálogos y aplicar reglas contables aprobadas.",
              "Conciliar coincidencias exactas y tolerancias previamente autorizadas.",
              "Registrar archivo de origen, fecha de corte, regla aplicada y versión.",
            ],
          },
          {
            heading: "Apoyo de IA — Segunda capa",
            classification: "propuesta",
            points: [
              "OCR/IA documental para extraer campos de soportes no estructurados.",
              "Detección de anomalías para priorizar partidas atípicas y explicar señales.",
              "Mostrar referencia al documento fuente y nivel de confianza cuando la herramienta lo permita.",
              "No sustituir reglas contables ni generar asientos definitivos.",
            ],
          },
          {
            heading: "Salidas",
            classification: "propuesta",
            points: [
              "Propuestas de coincidencia.",
              "Cola priorizada de excepciones.",
              "Reporte de diferencias, fuentes, reglas y responsables.",
              "Bitácora de correcciones y decisiones humanas.",
            ],
          },
          {
            heading: "Revisión humana y acción",
            classification: "propuesta",
            points: [
              "El analista valida cada excepción y documenta la resolución.",
              "El Controller/autoridad financiera aprueba ajustes y cierre.",
              "El registro en el ERP se realiza mediante el mecanismo manual o de importación autorizado.",
              "Si falta información, hay baja confianza, contradicción o falla técnica, la partida se detiene y pasa a revisión manual.",
            ],
          },
        ],
      },
      {
        blockNumber: 5,
        blockKey: "para_quien",
        titleEs: "5. ¿Para quién?",
        titleOriginalPt: "Para quem?",
        summary:
          "Analistas de Contabilidad/Finanzas como usuarios directos, Controller como autoridad de aprobación, TI/Datos en soporte y áreas beneficiarias (Tesorería, Operaciones, Dirección).",
        items: [
          {
            id: "c1-u1",
            text: "Usuarios directos: analistas de Contabilidad y Finanzas, responsables de preparar y revisar conciliaciones y resolver excepciones.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 5, p. 2",
          },
          {
            id: "c1-u2",
            text: "Responsable de aprobación: Controller o gerente financiero, quien conserva la autoridad sobre ajustes, asientos y cierre.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 5, p. 2",
          },
          {
            id: "c1-u3",
            text: "Soporte técnico: TI / responsable de datos, encargado de permisos, importaciones, bitácora, continuidad y controles técnicos.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 5, p. 2",
          },
          {
            id: "c1-u4",
            text: "Áreas beneficiarias: Tesorería, Operaciones y Dirección, por la disponibilidad más oportuna de información de cierre.",
            classification: "hipotesis",
            sourceRef: "R0_CAN_01 · Sec. 5, p. 2",
          },
          {
            id: "c1-u5",
            text: "La asignación de nombres y responsables efectivos queda pendiente de confirmación por Taranis Black.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 5, p. 2",
          },
        ],
      },
      {
        blockNumber: 6,
        blockKey: "datos",
        titleEs: "6. Datos",
        titleOriginalPt: "Dados",
        summary:
          "Exportaciones del ERP, tres hojas locales no sincronizadas y soportes (facturas, boletos, comprobantes) bajo controles LGPD/ANPD y uso exclusivo de datos sintéticos o anonimizados en diseño.",
        items: [
          {
            id: "c1-d1",
            text: "Exportaciones del ERP: propietario funcional propuesto Finanzas/TI. Período, frecuencia, esquema y autorización de extracción: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 2",
          },
          {
            id: "c1-d2",
            text: "Hoja de control de crédito: archivo local; propietario y custodio por confirmar. El SIPOC indica que no está sincronizada.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 2",
          },
          {
            id: "c1-d3",
            text: "Tabla de precios: propietario propuesto Comercial/Finanzas (confirmar). Frecuencia y control de versiones: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 2",
          },
          {
            id: "c1-d4",
            text: "Tabla de fletes: propietario propuesto Operaciones (confirmar). Frecuencia y control de versiones: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 3",
          },
          {
            id: "c1-d5",
            text: "Facturas, boletos y comprobantes: repositorios y responsables por confirmar. Pueden contener datos personales o financieros de personas naturales.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 3",
          },
          {
            id: "c1-d6",
            text: "Condición regulatoria y privacidad: antes de utilizar datos reales se debe documentar finalidad, base legal, roles controlador/operador, titulares, retención y transferencias. Para Brasil, LGPD y reglas ANPD son marco principal cuando se active su ámbito. Durante diseño y pruebas iniciales usar datos sintéticos o anonimizados (seudonimización ≠ anonimización) y no cargar datos confidenciales en servicios públicos no aprobados.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 6, p. 3",
          },
        ],
      },
      {
        blockNumber: 7,
        blockKey: "herramientas",
        titleEs: "7. Herramientas",
        titleOriginalPt: "Ferramentas",
        summary:
          "Intercambio controlado CSV/XLSX (sin API de ERP), Power Query/reglas determinísticas, OCR/anomalías por evaluar, repositorio con bitácora y seguridad por mínimo privilegio.",
        items: [
          {
            id: "c1-h1",
            text: "Integración: intercambio controlado de archivos CSV/XLSX o captura asistida. El ERP no dispone de API según el SIPOC; no se presupone integración directa. RPA de interfaz solo después de prueba de estabilidad, autorización y controles.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
          {
            id: "c1-h2",
            text: "Procesamiento: Power Query o herramienta equivalente para ingesta y normalización; motor de reglas determinísticas aprobado por Finanzas.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
          {
            id: "c1-h3",
            text: "IA: OCR/IA documental y detección de anomalías en piloto acotado, con proveedor/modelo por evaluar y aprobación previa de Privacidad/Jurídica y TI/Seguridad.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
          {
            id: "c1-h4",
            text: "Almacenamiento e interfaz: repositorio corporativo con permisos por rol, versionado, retención definida y trazabilidad; reporte y cola de excepciones con herramienta por evaluar.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
          {
            id: "c1-h5",
            text: "Seguridad: mínimo privilegio, cifrado, logs protegidos, segregación de funciones, control de exportaciones, respaldo y gestión de incidentes.",
            classification: "propuesta",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
          {
            id: "c1-h6",
            text: "Costos, licencias, proveedor, región de almacenamiento, subprocesadores y responsable técnico: por confirmar. La selección tecnológica se realizará después de validar proceso, datos y controles.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_01 · Sec. 7, p. 3",
          },
        ],
      },
    ],
    risksAndControls: [
      {
        id: "c1-r1",
        risk: "Datos incompletos o desactualizados",
        control: "Validar esquema, fecha de corte, integridad y propietario; bloquear lotes no conformes.",
        classification: "propuesta",
      },
      {
        id: "c1-r2",
        risk: "Extracción OCR incorrecta",
        control: "Mostrar fuente y confianza; verificar campos críticos; derivar baja confianza a revisión manual.",
        classification: "propuesta",
      },
      {
        id: "c1-r3",
        risk: "Anomalías mal clasificadas",
        control: "Probar con muestra etiquetada, medir falsos positivos/negativos y mantener umbrales aprobados.",
        classification: "propuesta",
      },
      {
        id: "c1-r4",
        risk: "Alteración de registros contables",
        control: "La IA no tendrá permisos de escritura contable ni de pago; toda modificación seguirá el procedimiento autorizado y la segregación vigente.",
        classification: "propuesta",
      },
      {
        id: "c1-r5",
        risk: "Exposición de datos",
        control: "Minimización, clasificación, permisos, proveedor aprobado, evaluación de transferencias internacionales y registros.",
        classification: "propuesta",
      },
    ],
    nonNegotiableLimits: [
      "La IA no contabiliza ni modifica libros contables.",
      "La IA no cierra períodos contables ni cambia maestros.",
      "La IA no autoriza pagos ni aprueba excepciones.",
      "La revisión humana debe ser sustantiva y realizada por personal con autoridad (Controller / Finanzas).",
    ],
    implementationPhases: [
      {
        phase: "Fase 0",
        title: "Validación (antes del piloto)",
        description:
          "Confirmar proceso, responsables, calendario, reglas, fuentes, calidad, permisos, base legal, proveedor y arquitectura. Aprobar criterios de parada.",
      },
      {
        phase: "Fase 1",
        title: "Estandarización sin IA",
        description:
          "Inventariar archivos; acordar diccionario y formatos; consolidar repositorio; instrumentar bitácora; implementar validaciones y reglas determinísticas.",
      },
      {
        phase: "Fase 2",
        title: "Piloto asistido",
        description:
          "Seleccionar muestra controlada; ejecutar OCR y detección de anomalías en modo de apoyo; comparar con revisión humana; medir calidad, tiempo, errores e incidencias.",
      },
      {
        phase: "Fase 3",
        title: "Decisión de escalamiento",
        description:
          "Ampliar únicamente si Finanzas, Controller, TI/Seguridad y Privacidad/Jurídica aprueban resultados y controles. Mantener contingencia manual y reversibilidad.",
      },
    ],
    pendingDecisions: [
      "Confirmar el flujo contable real y los tipos de conciliación incluidos.",
      "Nombrar al dueño del proceso, Controller aprobador y responsable técnico.",
      "Confirmar definiciones de KPI, calendario y fuentes oficiales.",
      "Inventariar campos, calidad, propietarios, retención y permisos de cada fuente.",
      "Aprobar reglas contables, tolerancias y segregación de funciones.",
      "Determinar proveedor/modelo, región de datos, subprocesadores, contrato y mecanismo de transferencia.",
      "Aprobar alcance, muestra, umbrales y criterios de parada del piloto.",
      "Resolver la discrepancia del Mock Kit: ingresos reales de USD 48,50 M en Resultados_trimestrales frente a USD 47,40 M en Ingresos_por_producto. No afecta directamente este Canvas, pero debe permanecer registrada para análisis financiero consolidado.",
    ],
    traceabilityNotes: [
      "Fuentes del caso: 05_Finanzas_Presupuesto_vs_Real.xlsx (hoja Cuellos_de_botella_y_costos) y 06_Descripcion_del_proceso_operativo_SIPOC.pdf.",
      "La línea base de 7 días, meta de 2 días e impacto estimado de USD 180.000/año proceden del Mock Kit.",
      "La existencia de ERP sin API y hojas locales no sincronizadas procede del SIPOC.",
      "Este documento desarrolla los siete bloques del AI Canvas en formato empresarial. No acredita validación con responsables de Taranis Black, aprobación corporativa, uso de StartSe, contratación de proveedor, piloto, despliegue ni ahorro realizado.",
    ],
    sourceFiles: [
      "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf",
      "05_Finanzas_Presupuesto_vs_Real.xlsx (Cuellos_de_botella_y_costos)",
      "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
    ],
    approvalControl: [
      { role: "Dueño del proceso", assignee: "Por designar", status: "Pendiente" },
      { role: "Controller / Finanzas", assignee: "Por designar", status: "Pendiente" },
      { role: "TI / Seguridad", assignee: "Por designar", status: "Pendiente" },
      { role: "Privacidad / Jurídica", assignee: "Por designar", status: "Pendiente" },
    ],
  },
  {
    code: "R0-CAN-02",
    slug: "r0-can-02",
    title: "Riesgo de morosidad B2B y priorización de cobranza",
    shortTitle: "Riesgo de morosidad B2B",
    subtitle: "Documento de diseño de caso de uso de inteligencia artificial",
    organization: "Taranis Black",
    program: "ONE AI for Business G11 · Ruta 4 — Finanzas y Operaciones",
    version: "1.0 — Versión final documental",
    date: "28 de noviembre de 2026",
    documentStatus: "Diseño propuesto · Pendiente de validación organizacional",
    priorityOrder: 3,
    qualitativeScores: {
      impact: 4.2,
      effort: 4.5,
      decision: "3 — Diagnóstico de datos y reglas primero",
      scoreNote:
        "Puntuación cualitativa ponderada (escala 1–5) documentada en R0_Etapa2_Priorizacion_y_Gestion_del_Cambio.md; refleja alta incertidumbre de datos granulares de cartera.",
    },
    headlineMetric: {
      label: "Morosidad B2B > 90 días",
      current: "3,4% de ingresos",
      target: "≤1,2%",
      context:
        "Provisión deudores dudosos: USD 1.110.000 real vs. USD 440.000 presupuesto (+USD 670.000). No sumar provisión con impacto estimado de morosidad.",
      classification: "dato_documentado",
    },
    executiveSummary:
      "Se propone fortalecer la gestión de cartera B2B mediante una secuencia gradual: primero, calidad de datos, conciliación de pagos y análisis descriptivo de antigüedad (aging); después, reglas transparentes de segmentación y priorización; y solo en una fase posterior, un modelo predictivo si existe histórico suficiente, etiquetas confiables y controles de sesgo y estabilidad. El Mock Kit reporta morosidad B2B superior a 90 días de 3,4% de los ingresos frente a una meta de 1,2%, y una provisión para deudores dudosos de USD 1.110.000 frente a USD 440.000 presupuestados. La IA podrá resumir información autorizada y sugerir prioridades de revisión, pero no bloquear clientes, modificar límites, declarar incobrabilidad ni iniciar acciones legales de forma autónoma.",
    aiType: "Secuencia gradual: Descriptivo / Reglas transparentes + GenAI resumen (condicionado) + Predictivo opcional sujeto a histórico",
    blocks: [
      {
        blockNumber: 1,
        blockKey: "problema",
        titleEs: "1. Problema",
        titleOriginalPt: "Problema",
        summary:
          "Gestión de cobranza B2B manual vía correo electrónico, morosidad >90 días del 3,4% frente a meta del 1,2%, y desviación de +USD 670.000 en provisión para deudores dudosos sin detalle granular de cartera disponible.",
        items: [
          {
            id: "c2-p1",
            text: "La gestión de cobranza B2B se describe como no automatizada y dependiente de recordatorios enviados manualmente por correo electrónico.",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Cuellos_de_botella_y_costos (causa raíz)",
          },
          {
            id: "c2-p2",
            text: "El Mock Kit reporta una morosidad superior a 90 días equivalente al 3,4% de los ingresos, frente a una meta de 1,2% (diferencia de 2,2 puntos porcentuales).",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Cuellos_de_botella_y_costos",
          },
          {
            id: "c2-p3",
            text: "Reporta USD 1.110.000 de provisión real para deudores dudosos frente a USD 440.000 presupuestados, una diferencia de USD 670.000.",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Resultados_trimestrales",
          },
          {
            id: "c2-p4",
            text: "El kit registra USD 1.110.000/año como impacto estimado de PDD/morosidad. Esta cifra es una estimación de la fuente y NO debe sumarse a la provisión real como si fueran impactos independientes, ni interpretarse como recuperación potencial garantizada.",
            classification: "discrepancia",
            sourceRef: "R0_CAN_02_Riesgo_Morosidad_B2B_Priorizacion_Cobranza_vFinal.pdf · p. 1 & 4",
            note: "Advertencia contable explícita: evitar doble conteo de provisión y morosidad.",
          },
          {
            id: "c2-p5",
            text: "La información consultada no contiene el detalle granular de cartera por cliente, factura, días vencidos, pagos aplicados, disputas, promesas de pago ni resultado de gestiones. Por tanto, no se puede afirmar todavía qué segmentos explican la morosidad ni construir un modelo predictivo validado.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02_Riesgo_Morosidad_B2B_Priorizacion_Cobranza_vFinal.pdf · p. 1",
          },
        ],
      },
      {
        blockNumber: 2,
        blockKey: "indicadores",
        titleEs: "2. Indicadores de éxito",
        titleOriginalPt: "Indicadores de sucesso",
        summary:
          "Seguimiento de morosidad B2B >90 días, provisión para deudores dudosos y recuperación por segmento tras conciliación y definición de denominador.",
        items: [
          {
            id: "c2-k1",
            text: "Los KPI deberán definirse y aprobarse con Finanzas y Crédito/Cobranza antes de establecer metas operativas adicionales. Los valores actuales proceden del Mock Kit; los campos sin evidencia se marcan como pendientes.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 2, p. 1",
          },
        ],
        kpis: [
          {
            id: "c2-kpi-1",
            indicator: "Mora B2B > 90 días (% de ingresos)",
            currentBaseline: "3,4% de ingresos",
            target: "≤1,2%",
            timeframe: "Horizonte por definir con Dirección/Finanzas",
            formula:
              "Saldo de cartera B2B vencida >90 días / denominador de ingresos aprobado × 100 (fórmula exacta y denominador por confirmar)",
            source: "Reporte de cartera / hoja financiera (corte por validar)",
            owner: "Crédito y Cobranza (propuesto)",
            classification: "dato_documentado",
            pendingValidation: "Confirmar definición de morosidad >90 días, denominador, moneda, fecha de corte y perímetro B2B",
          },
          {
            id: "c2-kpi-2",
            indicator: "Provisión para deudores dudosos (PDD)",
            currentBaseline: "USD 1.110.000 real (USD 440.000 presupuesto; +USD 670.000)",
            target: "Según política de riesgo, metodología contable y cartera; aprobar cifra objetivo",
            timeframe: "Revisión mensual y siguiente ciclo presupuestario",
            formula: "Según metodología contable aprobada sobre cartera vencida",
            source: "Resultados_trimestrales / mayor contable",
            owner: "Finanzas / Controller (propuesto)",
            classification: "dato_documentado",
          },
          {
            id: "c2-kpi-3",
            indicator: "Recuperación por segmento",
            currentBaseline: "Por confirmar",
            target: "Definir después de segmentar y validar cartera",
            timeframe: "Piloto de 8–12 semanas (propuesto)",
            formula: "Cobros efectivos sobre saldo vencido por segmento definido",
            source: "ERP / auxiliar de cartera / recibos aplicados",
            owner: "Jefatura de Cobranza (propuesto)",
            classification: "por_confirmar",
          },
        ],
        complementaryKpis:
          "Indicadores complementarios (definiciones, fuentes, responsables y metas por confirmar): porcentaje de pagos aplicados correctamente, cuentas con disputa, promesas cumplidas, tasa de contacto efectivo, recuperación por cohorte y falsos positivos/negativos si se evalúa un modelo.",
      },
      {
        blockNumber: 3,
        blockKey: "sin_ia",
        titleEs: "3. Cómo resolver SIN IA",
        titleOriginalPt: "Como resolver SEM AI",
        summary:
          "Proceso actual manual de cinco pasos con fuentes, reglas de segmentación y criterios de priorización pendientes de documentación.",
        items: [
          {
            id: "c2-s1",
            text: "1. Crédito y Cobranza obtiene el estado de cartera y vencimientos desde los sistemas actuales. Fuentes exactas, cobertura y frecuencia: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 3, p. 1",
          },
          {
            id: "c2-s2",
            text: "2. El equipo revisa saldos, antigüedad y antecedentes de pago. Las reglas de segmentación actuales no están documentadas en el kit.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 3, p. 1",
          },
          {
            id: "c2-s3",
            text: "3. Los analistas priorizan contactos y acciones de cobro. Criterios, responsables, tiempos y canales: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 3, p. 1",
          },
          {
            id: "c2-s4",
            text: "4. Se registran gestiones y pagos aplicados. La completitud y calidad del registro deben verificarse.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 3, p. 2",
          },
          {
            id: "c2-s5",
            text: "5. Finanzas calcula la morosidad y la provisión. El kit reporta 3,4% de ingresos para mora B2B >90 días y provisión real de USD 1,11 M.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_02 · Sec. 3, p. 2",
          },
        ],
      },
      {
        blockNumber: 4,
        blockKey: "con_ia",
        titleEs: "4. Cómo resolver CON IA",
        titleOriginalPt: "Como resolver COM AI",
        summary:
          "Primero conciliación de pagos y aging determinístico; luego resúmenes asistidos por IA generativa y evaluación condicional de modelo predictivo solo si existe histórico suficiente.",
        items: [
          {
            id: "c2-ia-note",
            text: "La capacidad predictiva es una hipótesis condicionada a validar si existe histórico granular suficiente y etiquetas de resultado confiables.",
            classification: "hipotesis",
            sourceRef: "R0_CAN_02 · Sec. 4, p. 2",
          },
        ],
        subgroups: [
          {
            heading: "Entradas",
            classification: "propuesta",
            points: [
              "Cartera histórica y vigente con saldo, fecha de factura, vencimiento, moneda y estado.",
              "Pagos recibidos y su aplicación a facturas.",
              "Notas de crédito, disputas, acuerdos y promesas de pago.",
              "Condiciones contractuales, límites y antecedentes de cobranza, solo cuando sean necesarios y estén autorizados.",
            ],
          },
          {
            heading: "Tratamiento determinístico — Primera capa",
            classification: "propuesta",
            points: [
              "Calcular días de mora y saldos vencidos con reglas aprobadas.",
              "Conciliar pagos, notas de crédito y ajustes antes de clasificar una cuenta.",
              "Aplicar segmentos descriptivos y reglas transparentes; registrar fecha de corte y fuente.",
              "Separar cuentas con disputa, pagos no aplicados o información incompleta para revisión.",
            ],
          },
          {
            heading: "Apoyo de IA — Fase condicionada",
            classification: "hipotesis",
            points: [
              "IA generativa puede resumir el historial autorizado de una cuenta, citando los registros de origen y sin inventar causas.",
              "Un modelo predictivo de propensión a pago/incumplimiento solo se evaluará cuando exista histórico suficiente, etiquetas de resultado confiables, variables permitidas y evaluación de sesgos, estabilidad y desempeño.",
              "Las explicaciones deben permitir al analista entender qué señales influyeron; no presentar correlaciones como causas.",
            ],
          },
          {
            heading: "Salidas",
            classification: "propuesta",
            points: [
              "Reporte de aging por tramos definidos por Finanzas.",
              "Lista priorizada de cuentas para revisión humana.",
              "Resumen de historial y alertas de calidad/disputa.",
              "Indicadores de seguimiento, recuperación y errores.",
            ],
          },
          {
            heading: "Revisión humana y acción",
            classification: "propuesta",
            points: [
              "El analista verifica pagos no aplicados, notas de crédito, disputas y contexto comercial.",
              "El jefe de Crédito/Cobranza o autoridad definida aprueba las acciones conforme a la política vigente.",
              "Los contactos se realizan por canales autorizados y se registra su resultado.",
              "Si existen datos incompletos, disputa activa, inconsistencia o señal fuera de rango, el caso pasa a revisión manual; no se ejecutan sanciones automáticas.",
            ],
          },
        ],
      },
      {
        blockNumber: 5,
        blockKey: "para_quien",
        titleEs: "5. ¿Para quién?",
        titleOriginalPt: "Para quem?",
        summary:
          "Analistas y Jefatura de Crédito y Cobranza, Finanzas/Controller, Tesorería, Comercial, y clientes corporativos (distinguiendo personas naturales vinculadas).",
        items: [
          {
            id: "c2-u1",
            text: "Usuarios directos: analistas de Crédito y Cobranza, responsables de revisar cartera, validar saldos y priorizar gestiones.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 5, p. 2",
          },
          {
            id: "c2-u2",
            text: "Responsable de aprobación: jefe de Crédito/Cobranza o gerente financiero, según la matriz de atribuciones que Taranis Black deberá confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 5, p. 2",
          },
          {
            id: "c2-u3",
            text: "Áreas relacionadas: Finanzas/Controller, Tesorería y Comercial, por la conciliación de pagos, notas de crédito, disputas y contexto de clientes.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 5, p. 2",
          },
          {
            id: "c2-u4",
            text: "Personas y entidades afectadas: clientes corporativos y, cuando se procesen datos personales incidentales, representantes, contactos, empresarios individuales o garantes. Debe distinguirse la información de la persona jurídica de los datos personales de personas naturales vinculadas.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 5, p. 2",
          },
        ],
      },
      {
        blockNumber: 6,
        blockKey: "datos",
        titleEs: "6. Datos",
        titleOriginalPt: "Dados",
        summary:
          "Cuentas por cobrar, pagos y aplicaciones, notas de crédito/disputas, historial de cobranza y atributos contractuales; todos pendientes de verificación de cobertura, calidad y base legal.",
        items: [
          {
            id: "c2-d1",
            text: "Cuentas por cobrar (saldo, fecha de factura, vencimiento, moneda, cliente, estado): fuente/propietario propuesto ERP/Finanzas. Período, frecuencia, cobertura y calidad: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 2",
          },
          {
            id: "c2-d2",
            text: "Pagos y aplicaciones: fuente propuesta Tesorería/ERP y extractos bancarios. Conciliación, latencia y trazabilidad: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 2",
          },
          {
            id: "c2-d3",
            text: "Notas de crédito, disputas y acuerdos: fuente propuesta Finanzas/Comercial. Completitud y codificación: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 2",
          },
          {
            id: "c2-d4",
            text: "Historial de cobranza y promesas de pago: fuente propuesta Cobranza/CRM o registros manuales. Existencia, cobertura y consistencia: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 3",
          },
          {
            id: "c2-d5",
            text: "Atributos de clientes y contratos: fuente propuesta Comercial/Legal. Finalidad, autorización, minimización y necesidad: por validar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 3",
          },
          {
            id: "c2-d6",
            text: "Privacidad y no discriminación: aplicar LGPD y reglas ANPD para Brasil cuando se active su ámbito. La información de una persona jurídica no es automáticamente dato personal; sí pueden serlo los datos de representantes, contactos, empresarios individuales y garantes. Prohibido usar atributos sensibles o variables proxy discriminatorias. Usar datos sintéticos o anonimizados en diseño y pruebas iniciales.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 6, p. 3",
          },
        ],
      },
      {
        blockNumber: 7,
        blockKey: "herramientas",
        titleEs: "7. Herramientas",
        titleOriginalPt: "Ferramentas",
        summary:
          "Exportaciones periódicas aprobadas del ERP (sin API), repositorio con diccionario/linaje para aging determinístico, tablero por evaluar y control de acceso por rol.",
        items: [
          {
            id: "c2-h1",
            text: "Integración: exportaciones periódicas aprobadas desde el ERP y conciliación de pagos; no se presupone conexión API directa. La arquitectura debe poder operar con archivos autorizados mientras no exista integración aprobada.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_02 · Sec. 7, p. 3",
          },
          {
            id: "c2-h2",
            text: "Procesamiento: repositorio de cartera con diccionario de datos, fecha de corte y linaje; reglas determinísticas para aging, saldos y conciliación.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 7, p. 3",
          },
          {
            id: "c2-h3",
            text: "IA: primera fase con analítica descriptiva y reglas explicables. IA generativa para resumen de información autorizada y modelo predictivo únicamente después de demostrar suficiencia y calidad del histórico.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 7, p. 3",
          },
          {
            id: "c2-h4",
            text: "Interfaz y seguridad: tablero de aging, lista priorizada y explicación de señales (herramienta por evaluar); acceso por rol, registro de consultas y cambios, cifrado, retención limitada, control de exportaciones y revisión de proveedores/subprocesadores.",
            classification: "propuesta",
            sourceRef: "R0_CAN_02 · Sec. 7, p. 3",
          },
          {
            id: "c2-h5",
            text: "Costos, licencias, proveedor, región de almacenamiento, subprocesadores y responsable técnico: por confirmar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_02 · Sec. 7, p. 3",
          },
        ],
      },
    ],
    risksAndControls: [
      {
        id: "c2-r1",
        risk: "Datos desactualizados o pagos no aplicados",
        control: "Conciliar pagos y notas de crédito antes de calcular aging; registrar fecha de corte y fuente.",
        classification: "propuesta",
      },
      {
        id: "c2-r2",
        risk: "Disputas y desacuerdos comerciales",
        control: "Excluir de acciones automáticas y derivar a revisión de Finanzas/Comercial.",
        classification: "propuesta",
      },
      {
        id: "c2-r3",
        risk: "Sesgo o discriminación",
        control: "Excluir atributos sensibles y proxies no justificados; evaluar resultados por segmentos pertinentes y documentar variables.",
        classification: "propuesta",
      },
      {
        id: "c2-r4",
        risk: "Predicción inestable o etiquetas deficientes",
        control: "No entrenar ni desplegar modelo hasta validar cobertura, calidad, representatividad, definición de resultado y desempeño fuera de muestra.",
        classification: "propuesta",
      },
      {
        id: "c2-r5",
        risk: "Exposición de datos y transferencias",
        control: "Minimizar, limitar accesos, evaluar proveedores, contratos, ubicación, subprocesadores y mecanismo legal de transferencia.",
        classification: "propuesta",
      },
    ],
    nonNegotiableLimits: [
      "La IA no bloquea clientes ni modifica límites de crédito.",
      "La IA no declara incobrabilidad ni calcula/registra provisiones contables definitivas.",
      "La IA no inicia acciones legales ni decide sanciones.",
      "Las decisiones corresponden a personas autorizadas y deben quedar justificadas y registradas.",
    ],
    implementationPhases: [
      {
        phase: "Fase 0",
        title: "Validación de datos y política",
        description:
          "Identificar fuentes, custodios, titulares, finalidades, bases legales, calidad, períodos, reglas de mora y proceso de disputas.",
      },
      {
        phase: "Fase 1",
        title: "Base descriptiva",
        description:
          "Construir dataset controlado, conciliar pagos/notas de crédito y producir aging reproducible con fecha de corte y reglas aprobadas.",
      },
      {
        phase: "Fase 2",
        title: "Priorización basada en reglas",
        description:
          "Definir segmentos explicables y una cola de revisión; medir recuperación, tiempos, contacto efectivo y correcciones.",
      },
      {
        phase: "Fase 3",
        title: "Evaluación predictiva opcional",
        description:
          "Estudiar si el histórico permite etiquetas confiables y un modelo útil. Ejecutar pruebas retrospectivas y en modo sombra; revisar sesgos, estabilidad, explicabilidad y beneficio incremental frente a reglas simples.",
      },
      {
        phase: "Fase 4",
        title: "Decisión de escalamiento",
        description:
          "Avanzar solo con aprobación de Crédito, Finanzas, TI/Seguridad y Privacidad/Jurídica. Mantener revisión humana y mecanismo de reversión.",
      },
    ],
    pendingDecisions: [
      "Confirmar la definición de morosidad >90 días, denominador, moneda, fecha de corte y perímetro B2B.",
      "Confirmar fuentes oficiales de cuentas por cobrar, pagos, notas de crédito, disputas y gestiones.",
      "Nombrar dueños de datos, jefe aprobador y responsables de medición.",
      "Documentar reglas de aging, segmentación, provisión y cobranza vigentes.",
      "Confirmar base legal, roles LGPD, derechos de titulares, proveedores y transferencias internacionales.",
      "Definir si existe histórico suficiente para estudiar predicción; no asumir que existe.",
      "Aprobar muestra, métricas, umbrales de error y criterios de parada antes de piloto.",
      "No sumar USD 1.110.000 de impacto anual estimado a USD 1.110.000 de provisión real; son referencias distintas del kit y requieren interpretación contable.",
    ],
    traceabilityNotes: [
      "Fuentes principales: 05_Finanzas_Presupuesto_vs_Real.xlsx, hoja Cuellos_de_botella_y_costos (morosidad B2B >90 días: meta 1,2%, real 3,4%, impacto anual estimado USD 1.110.000); hoja Resultados_trimestrales (provisión para deudores dudosos: presupuesto USD 440.000, real USD 1.110.000).",
      "Los datos sobre proceso no automatizado y recordatorios manuales proceden de la columna de causa raíz de Cuellos_de_botella_y_costos.",
      "No acredita validación con responsables de Taranis Black, aprobación corporativa, disponibilidad de histórico, uso de StartSe, contratación de proveedor, piloto, despliegue ni recuperación lograda.",
    ],
    sourceFiles: [
      "R0_CAN_02_Riesgo_Morosidad_B2B_Priorizacion_Cobranza_vFinal.pdf",
      "05_Finanzas_Presupuesto_vs_Real.xlsx (Cuellos_de_botella_y_costos & Resultados_trimestrales)",
    ],
    approvalControl: [
      { role: "Dueño de Crédito/Cobranza", assignee: "Por designar", status: "Pendiente" },
      { role: "Finanzas / Controller", assignee: "Por designar", status: "Pendiente" },
      { role: "TI / Seguridad", assignee: "Por designar", status: "Pendiente" },
      { role: "Privacidad / Jurídica", assignee: "Por designar", status: "Pendiente" },
    ],
  },
  {
    code: "R0-CAN-03",
    slug: "r0-can-03",
    title: "Aprobación de crédito y liberación controlada de pedidos B2B",
    shortTitle: "Aprobación de crédito B2B",
    subtitle: "Documento empresarial de diseño del caso de uso de inteligencia artificial",
    organization: "Taranis Black",
    program: "ONE AI for Business G11 · Ruta 4 — Finanzas y Operaciones",
    version: "1.0 — Versión final documental",
    date: "28 de noviembre de 2026",
    documentStatus: "Diseño propuesto · Pendiente de validación organizacional",
    priorityOrder: 1,
    qualitativeScores: {
      impact: 4.65,
      effort: 2.85,
      decision: "1 — Piloto de flujo y SLA",
      scoreNote:
        "Puntuación cualitativa ponderada (escala 1–5) documentada en R0_Etapa2_Priorizacion_y_Gestion_del_Cambio.md; prioridad #1 por claridad del cuello de botella y quick wins de flujo sin automatizar decisión crediticia.",
    },
    headlineMetric: {
      label: "Tiempo de homologación de crédito",
      current: "48 horas",
      target: "≤4 horas",
      context:
        "40 min consulta manual; 24–48 h espera gerencial; 180–220 pedidos/mes. Ciclo integral firma–despacho >5 días hábiles vs. meta 24 h (métrica distinta).",
      classification: "dato_documentado",
    },
    executiveSummary:
      "Se propone rediseñar el flujo de homologación de crédito B2B mediante captura estructurada de solicitudes, validaciones determinísticas, expediente digital único, seguimiento de estados y alertas de SLA. La IA documental podrá extraer información de propuestas PDF, identificar campos faltantes o inconsistencias y resumir el expediente con referencias a sus fuentes. El cuello de botella reportado es de 48 horas frente a una meta máxima de 4 horas; la consulta manual consume aproximadamente 40 minutos por propuesta y la espera gerencial reportada es de 24–48 horas. El primer piloto se enfocará en reducir fricción y hacer visible el flujo, no en automatizar la decisión crediticia. La aprobación, rechazo, límites y excepciones permanecerán bajo autoridad humana.",
    aiType: "Flujo estructurado + Validación determinística + OCR / IA documental para extracción y detección de inconsistencias",
    blocks: [
      {
        blockNumber: 1,
        blockKey: "problema",
        titleEs: "1. Problema",
        titleOriginalPt: "Problema",
        summary:
          "Homologación de crédito B2B de 48 horas frente a meta máxima de 4 horas, con 40 min de consulta manual, espera gerencial de 24–48 h, propuestas incompletas y USD 1.250.000/año estimados en pedidos cancelados.",
        items: [
          {
            id: "c3-p1",
            text: "La homologación de crédito B2B tarda 48 horas frente a una meta máxima de 4 horas.",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx · Hoja Cuellos_de_botella_y_costos",
          },
          {
            id: "c3-p2",
            text: "El Mock Kit estima USD 1.250.000 anuales en pedidos cancelados asociados al cuello de botella. Esta estimación es un impacto reportado por el Mock Kit, no ahorro garantizado ni recuperación automática atribuible al proyecto. El número de pedidos cancelados, su motivo codificado y la base de cálculo deben confirmarse.",
            classification: "dato_documentado",
            sourceRef: "05_Finanzas_Presupuesto_vs_Real.xlsx & R0_CAN_03 · p. 1",
            note: "Tasa y conteo exacto de pedidos cancelados: por confirmar.",
          },
          {
            id: "c3-p3",
            text: "El proceso comienza con recepción por correo de propuesta firmada; continúa con consultas manuales al ERP legado, Serasa y hoja Excel local (~40 minutos por propuesta); luego se solicita aprobación por correo con espera gerencial de 24–48 horas, antes de digitar manualmente la NF-e y enviar al CD.",
            classification: "dato_documentado",
            sourceRef: "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
          },
          {
            id: "c3-p4",
            text: "El canal procesa entre 180 y 220 pedidos corporativos al mes (70% de ingresos, USD 33,6 M/año y crecimiento anual de 35% según el SIPOC).",
            classification: "dato_documentado",
            sourceRef: "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
          },
          {
            id: "c3-p5",
            text: "El ciclo completo firma–despacho supera 5 días hábiles frente a una meta de 24 horas; esta métrica es contexto del proceso integral y NO debe confundirse con el tiempo de homologación de crédito (48 h vs. ≤4 h).",
            classification: "discrepancia",
            sourceRef: "R0_CAN_03_Aprobacion_Credito_Liberacion_Pedidos_B2B_vFinal.pdf · p. 1 & 4",
            note: "Separar estrictamente tiempo de homologación de crédito vs. ciclo integral firma–despacho.",
          },
        ],
      },
      {
        blockNumber: 2,
        blockKey: "indicadores",
        titleEs: "2. Indicadores de éxito",
        titleOriginalPt: "Indicadores de sucesso",
        summary:
          "Medición con timestamps por etapa para tiempo de homologación, pedidos cancelados por demora y completitud al primer envío.",
        items: [
          {
            id: "c3-k1",
            text: "Los indicadores deben medirse con timestamps por etapa y definiciones aprobadas por Crédito, Operaciones y Finanzas. No se asumirá que las 48 horas reportadas son promedio, mediana o percentil hasta validar la fuente.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_03 · Sec. 2, p. 1",
          },
        ],
        kpis: [
          {
            id: "c3-kpi-1",
            indicator: "Tiempo de homologación de crédito B2B",
            currentBaseline: "48 horas (estadístico exacto por validar)",
            target: "≤4 horas",
            timeframe: "Por definir; medir desde piloto",
            formula:
              "Timestamp de decisión de crédito menos timestamp de recepción de solicitud completa (medir mediana y P90; reportar también desde primer envío)",
            source: "Solicitudes con timestamps por etapa",
            owner: "Crédito / Operaciones (propuesto)",
            classification: "dato_documentado",
            pendingValidation: "Confirmar si 48 h es promedio, mediana, SLA u otro; definir horario hábil y pausas",
          },
          {
            id: "c3-kpi-2",
            indicator: "Pedidos cancelados por demora de crédito",
            currentBaseline: "Impacto estimado USD 1,25 M/año; número y tasa por confirmar",
            target: "Reducir vs. baseline validada; meta porcentual por aprobar",
            timeframe: "Trimestre posterior al piloto (sujeto a medición)",
            formula: "Pedidos cancelados con motivo validado 'demora de crédito' / total de pedidos B2B por período",
            source: "CRM, registro de pedidos y motivos codificados",
            owner: "Comercial + Finanzas (propuesto)",
            classification: "por_confirmar",
          },
          {
            id: "c3-kpi-3",
            indicator: "Solicitudes completas al primer envío",
            currentBaseline: "Por confirmar",
            target: "Definir tras medir una muestra inicial",
            timeframe: "Primeros 30 días de piloto (propuesto)",
            formula: "Solicitudes ingresadas sin faltantes críticos / total de solicitudes enviadas",
            source: "Formulario / registro de intake",
            owner: "Comercial / Crédito (propuesto)",
            classification: "por_confirmar",
          },
        ],
        complementaryKpis:
          "Indicadores complementarios: tiempo activo de consulta manual (baseline ~40 min), devoluciones por documentación, solicitudes próximas a incumplir SLA, tasa de excepciones OCR, correcciones humanas y ciclo firma–despacho (>5 días hábiles vs. ≤24 h; no confundir con homologación).",
      },
      {
        blockNumber: 3,
        blockKey: "sin_ia",
        titleEs: "3. Cómo resolver SIN IA",
        titleOriginalPt: "Como resolver SEM AI",
        summary:
          "Proceso actual documentado de cinco pasos + volumen de referencia (180–220 pedidos/mes) con tiempos por etapa y tasa de devolución pendientes de confirmación.",
        items: [
          {
            id: "c3-s1",
            text: "1. Comercial recibe por correo electrónico la propuesta firmada del cliente B2B. El kit señala que algunas propuestas llegan con campos incompletos.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 1",
          },
          {
            id: "c3-s2",
            text: "2. Finanzas/Crédito consulta manualmente el ERP legado, Serasa y una hoja Excel local. El SIPOC reporta aproximadamente 40 minutos por propuesta para la consulta manual.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 1",
          },
          {
            id: "c3-s3",
            text: "3. El analista prepara la solicitud de aprobación y la envía por correo. El kit reporta una espera gerencial de 24–48 horas.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 1",
          },
          {
            id: "c3-s4",
            text: "4. Una vez aprobada, se digita manualmente la NF-e y se remite la orden al centro de distribución.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 1",
          },
          {
            id: "c3-s5",
            text: "5. Resultado reportado: homologación de crédito de 48 horas frente a máximo 4 horas; ciclo firma–despacho superior a 5 días hábiles frente a meta de 24 horas. Volumen de referencia: 180–220 pedidos corporativos mensuales.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 1–2",
          },
          {
            id: "c3-s6",
            text: "Los tiempos por cada etapa, las tasas de devolución por documentación incompleta y la matriz real de atribuciones deben confirmarse con quienes ejecutan el proceso.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_03 · Sec. 3, p. 2",
          },
        ],
      },
      {
        blockNumber: 4,
        blockKey: "con_ia",
        titleEs: "4. Cómo resolver CON IA",
        titleOriginalPt: "Como resolver COM AI",
        summary:
          "Formulario digital obligatorio, validaciones determinísticas y expediente único con alertas SLA, apoyado por OCR/IA documental para extracción y detección de inconsistencias, manteniendo decisión crediticia 100% humana.",
        items: [
          {
            id: "c3-ia-note",
            text: "El primer piloto se enfocará en reducir fricción de flujo y hacer visible el SLA, no en automatizar la decisión crediticia ni implementar scoring autónomo.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Resumen ejecutivo & Sec. 4, p. 2",
          },
        ],
        subgroups: [
          {
            heading: "Entrada y origen",
            classification: "propuesta",
            points: [
              "Formulario digital obligatorio para solicitud B2B y documentos adjuntos, incluida propuesta firmada.",
              "Datos de identificación de la empresa, dirección y prueba de domicilio vigente, códigos de producto, condiciones comerciales y documentación requerida.",
              "Fuentes de consulta de crédito autorizadas, historial ERP y registros comerciales necesarios.",
            ],
          },
          {
            heading: "Tratamiento determinístico",
            classification: "propuesta",
            points: [
              "Validar campos obligatorios, formatos, identificación, dirección, códigos y completitud documental al ingreso.",
              "Consultar información mediante exportación autorizada o captura asistida; no asumir API disponible.",
              "Aplicar reglas vigentes de política de crédito, umbrales y atribuciones, previamente aprobadas.",
              "Crear expediente único con identificador, estado, responsable, timestamps y bitácora de eventos.",
              "Generar lista de faltantes y devolver al originador para completar, antes de consumir tiempo de aprobación.",
            ],
          },
          {
            heading: "Apoyo de IA documental",
            classification: "propuesta",
            points: [
              "Extraer campos de la propuesta PDF y documentos admitidos.",
              "Detectar discrepancias entre formulario, propuesta y fuentes consultadas.",
              "Mostrar dato extraído, documento/página de origen y nivel de confianza cuando la herramienta lo permita.",
              "Resumir el expediente y destacar excepciones; la IA no interpreta la política como autoridad decisoria ni determina solvencia por sí sola.",
            ],
          },
          {
            heading: "Salida",
            classification: "propuesta",
            points: [
              "Expediente estructurado y trazable.",
              "Checklist de completitud y consistencia.",
              "Bandeja de aprobación priorizada por SLA, con alertas de solicitudes próximas a vencer.",
              "Registro de aprobación, rechazo o solicitud de información con responsable y motivo.",
            ],
          },
          {
            heading: "Revisión humana y acción",
            classification: "propuesta",
            points: [
              "Analista de Crédito revisa discrepancias, verifica fuentes y confirma que el expediente esté completo.",
              "Gerente de Crédito o autoridad financiera definida decide aprobación, rechazo, límite o excepción y registra el motivo.",
              "Después de la decisión humana, Facturación continúa con NF-e y Operaciones/CD con el despacho mediante el procedimiento autorizado.",
              "Si el ERP no está disponible, se usa cola de contingencia y se conserva el expediente; datos faltantes, baja confianza o contradicciones escalan a revisión manual.",
            ],
          },
        ],
      },
      {
        blockNumber: 5,
        blockKey: "para_quien",
        titleEs: "5. ¿Para quién?",
        titleOriginalPt: "Para quem?",
        summary:
          "Comercial/SDR, Analista de Crédito, Gerente de Crédito (aprobador), Facturación/Operaciones/CD, TI/Seguridad y clientes B2B afectados.",
        items: [
          {
            id: "c3-u1",
            text: "Usuario directo — Comercial/SDR: necesita capturar solicitudes completas, adjuntar documentos y consultar el estado del expediente; usa el formulario y recibe alertas de faltantes.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 5, p. 2",
          },
          {
            id: "c3-u2",
            text: "Usuario directo — Analista de Crédito: necesita verificar datos y documentación con menor reproceso; utiliza el expediente, checklist, fuentes y bandeja de excepciones.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 5, p. 2",
          },
          {
            id: "c3-u3",
            text: "Responsable de aprobación — Gerente de Crédito o autoridad financiera definida: decide aprobación, rechazo, límites y excepciones según política vigente; registra motivo y evidencia.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 5, p. 2",
          },
          {
            id: "c3-u4",
            text: "Otros beneficiarios — Facturación/Contabilidad, Operaciones y Centro de Distribución: reciben decisión autorizada y expediente trazable antes de facturar y despachar.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 5, p. 2",
          },
          {
            id: "c3-u5",
            text: "Afectados — Clientes B2B y datos personales incidentales de representantes, contactos, empresarios individuales o garantes (con canales para corregir datos y cuestionar inexactitudes). Soporte: TI/Seguridad.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 5, p. 2",
          },
        ],
      },
      {
        blockNumber: 6,
        blockKey: "datos",
        titleEs: "6. Datos",
        titleOriginalPt: "Dados",
        summary:
          "Propuestas PDF, datos de identificación y domicilio, historial ERP y consultas Serasa, hojas locales no sincronizadas y timestamps por etapa bajo LGPD (art. 20) y control contractual.",
        items: [
          {
            id: "c3-d1",
            text: "Propuesta comercial firmada/PDF (Comercial): el kit reporta campos incompletos. Volumen, formatos, retención y acceso: por confirmar.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
          {
            id: "c3-d2",
            text: "Datos de cliente, identificación y dirección (CRM/Comercial): el SIPOC menciona ausencia de prueba de dirección actualizada; vigencia y validación deben definirse.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
          {
            id: "c3-d3",
            text: "Historial y estado de crédito (ERP legado y consulta Serasa): frecuencia, licencia, autorización, finalidad, condiciones de consulta y posibilidad de reutilización: por validar.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
          {
            id: "c3-d4",
            text: "Tabla de precios y control de crédito (hojas locales): el SIPOC indica que no están sincronizadas. Propietarios, control de versiones, código de producto y diccionario: por confirmar.",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
          {
            id: "c3-d5",
            text: "Timestamps de recepción, revisión, solicitud de aprobación, decisión, devolución, facturación y despacho; estado y motivo de cancelación: por instrumentar (indispensables para medir SLA y cancelaciones).",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
          {
            id: "c3-d6",
            text: "Marco LGPD (Lei 13.709/2018): distinguir persona jurídica de datos personales de representantes/contactos/garantes; evaluar art. 20 LGPD ante cualquier decisión exclusivamente automatizada sobre persona natural (el diseño mantiene decisión humana). Antes de usar Serasa o proveedores IA, verificar licencia, finalidad, contratos, subprocesadores y transferencia internacional ANPD. Usar datos sintéticos o anonimizados en diseño.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 6, p. 3",
          },
        ],
      },
      {
        blockNumber: 7,
        blockKey: "herramientas",
        titleEs: "7. Herramientas",
        titleOriginalPt: "Ferramentas",
        summary:
          "Formulario digital y workflow de estados/SLA, exportación autorizada del ERP (sin API), expediente único corporativo, OCR/IA documental por evaluar y seguridad estricta.",
        items: [
          {
            id: "c3-h1",
            text: "Integración/automatización: formulario digital y workflow con estados, responsables, timestamps y alertas SLA. Consulta al ERP mediante exportación autorizada o captura asistida (el ERP legado no tiene API según el SIPOC; RPA solo tras prueba de estabilidad y autorización).",
            classification: "dato_documentado",
            sourceRef: "R0_CAN_03 · Sec. 7, p. 3",
          },
          {
            id: "c3-h2",
            text: "Almacenamiento: expediente único en repositorio corporativo con permisos por rol, versionado, retención definida y bitácora de eventos.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 7, p. 3",
          },
          {
            id: "c3-h3",
            text: "Modelo/IA: OCR/IA documental para extracción de propuestas PDF, detección de faltantes e inconsistencias y resumen con referencias a la fuente. Modelo y proveedor por evaluar. La decisión de crédito no se automatiza.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 7, p. 3",
          },
          {
            id: "c3-h4",
            text: "Entrega/interfaz y seguridad: formulario de intake, bandeja de analistas/aprobadores, vista SLA, checklist (herramienta por evaluar); mínimo privilegio, segregación de funciones, cifrado, autenticación robusta, logs protegidos, control de exportaciones y continuidad.",
            classification: "propuesta",
            sourceRef: "R0_CAN_03 · Sec. 7, p. 3",
          },
          {
            id: "c3-h5",
            text: "Costo, responsable técnico y dependencias: por confirmar. Depende de política de crédito aprobada, disponibilidad de datos, autorización de consultas externas (Serasa) y evaluación de proveedor/contratos.",
            classification: "por_confirmar",
            sourceRef: "R0_CAN_03 · Sec. 7, p. 3",
          },
        ],
      },
    ],
    risksAndControls: [
      {
        id: "c3-r1",
        risk: "Decisión crediticia automatizada o sesgada",
        control: "Prohibir que IA apruebe/rechace solicitudes, fije límites, suspenda cuentas o autorice excepciones. La autoridad humana decide y registra el fundamento.",
        classification: "propuesta",
      },
      {
        id: "c3-r2",
        risk: "Datos incorrectos o incompletos",
        control: "Validaciones de entrada, referencias a fuente, vigencia de dirección y cola de aclaraciones; no continuar con expediente incompleto.",
        classification: "propuesta",
      },
      {
        id: "c3-r3",
        risk: "OCR erróneo o contradicciones",
        control: "Mostrar evidencia y confianza; campos críticos se verifican contra fuente; baja confianza deriva a revisión manual.",
        classification: "propuesta",
      },
      {
        id: "c3-r4",
        risk: "Consulta externa y Serasa sin autorización",
        control: "Validar licencia, finalidad, permisos, exactitud, actualización y condiciones contractuales antes de automatizar o reutilizar consultas.",
        classification: "propuesta",
      },
      {
        id: "c3-r5",
        risk: "ERP sin API y hojas no sincronizadas",
        control: "Usar intercambio controlado/captura asistida; reconciliar versiones y registrar fecha de extracción; RPA solo con autorización y pruebas.",
        classification: "propuesta",
      },
      {
        id: "c3-r6",
        risk: "Privacidad, transferencias y sesgo",
        control: "Minimizar datos, separar PJ de PN, evaluar transferencias internacionales y evitar atributos sensibles o proxies no justificados.",
        classification: "propuesta",
      },
    ],
    nonNegotiableLimits: [
      "La IA no decide solvencia crediticia ni aprueba o rechaza solicitudes.",
      "La IA no cambia límites de crédito ni autoriza excepciones.",
      "La IA no libera pedidos por autoridad propia ni inicia acciones adversas.",
      "La liberación del pedido ocurre solo después de decisión humana autorizada y controles operativos.",
    ],
    implementationPhases: [
      {
        phase: "Fase 0",
        title: "Diseño y validación",
        description:
          "Confirmar política de crédito, matriz de atribuciones, datos, licencias/consultas Serasa, roles LGPD, fuentes y reglas de SLA. Nombrar responsables y aprobar alcance del piloto.",
      },
      {
        phase: "Fase 1",
        title: "Estandarización sin IA",
        description:
          "Implementar formulario, checklist de documentos, ID único, estados, timestamps, bandeja, alertas SLA y bitácora. Mantener procedimiento manual autorizado para consulta ERP y aprobación.",
      },
      {
        phase: "Fase 2",
        title: "Piloto documental asistido",
        description:
          "Incorporar OCR/extracción y detección de inconsistencias en muestra controlada; comparar cada dato extraído con revisión humana; sin decisiones automáticas.",
      },
      {
        phase: "Fase 3",
        title: "Evaluación",
        description:
          "Medir mediana/P90 de homologación, completitud al primer envío, devoluciones, retrabajo, errores de extracción, pedidos cancelados por motivo y experiencia de usuarios. Mantener contingencia manual.",
      },
      {
        phase: "Fase 4",
        title: "Escalamiento",
        description:
          "Ampliar solo con aprobación de Crédito, Finanzas, TI/Seguridad y Privacidad/Jurídica. No añadir scoring automatizado sin evaluación independiente y autorización específica.",
      },
    ],
    pendingDecisions: [
      "Confirmar política de crédito, umbrales, matriz de atribuciones y autoridad final de aprobación.",
      "Confirmar definición y medición de las 48 horas: promedio, mediana, SLA, horario hábil y eventos de inicio/fin.",
      "Instrumentar timestamps por etapa y motivos normalizados de devolución/cancelación.",
      "Validar formulario, campos obligatorios, documentos, vigencia de dirección y reglas de completitud.",
      "Verificar autorización, licencia, finalidad y condiciones de consulta a Serasa y demás fuentes.",
      "Identificar propietarios, calidad, período, frecuencia y permisos de cada dataset.",
      "Definir herramienta, proveedor, almacenamiento, región, subprocesadores, contrato y transferencia internacional.",
      "Aprobar muestra, métricas, umbrales de OCR, criterios de parada y plan de contingencia.",
      "Confirmar cómo se relaciona el SLA de homologación (≤4 h) con el ciclo firma–despacho (≤24 h); son indicadores distintos.",
      "Validar el impacto estimado de USD 1,25 M con pedidos y causas de cancelación codificadas; no presentarlo como ahorro realizado.",
    ],
    traceabilityNotes: [
      "Fuentes principales: 05_Finanzas_Presupuesto_vs_Real.xlsx, hoja Cuellos_de_botella_y_costos (homologación 48 horas frente a máximo 4 horas; impacto anual estimado USD 1.250.000 asociado a pedidos cancelados por demora).",
      "06_Descripcion_del_proceso_operativo_SIPOC.pdf (flujo de cinco pasos, consulta manual de 40 minutos por propuesta, espera gerencial de 24–48 horas, 180–220 pedidos corporativos mensuales, ERP sin API y hojas locales no sincronizadas; ciclo firma–despacho >5 días hábiles).",
      "No acredita validación con responsables de Taranis Black, aprobación de política, autorización de consultas Serasa, contratación de proveedor, piloto, despliegue ni reducción efectiva de cancelaciones.",
    ],
    sourceFiles: [
      "R0_CAN_03_Aprobacion_Credito_Liberacion_Pedidos_B2B_vFinal.pdf",
      "05_Finanzas_Presupuesto_vs_Real.xlsx (Cuellos_de_botella_y_costos)",
      "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
    ],
    approvalControl: [
      { role: "Dueño del proceso B2B", assignee: "Por designar", status: "Pendiente" },
      { role: "Gerencia de Crédito / autoridad", assignee: "Por designar", status: "Pendiente" },
      { role: "Comercial / Operaciones", assignee: "Por designar", status: "Pendiente" },
      { role: "TI / Seguridad", assignee: "Por designar", status: "Pendiente" },
      { role: "Privacidad / Jurídica", assignee: "Por designar", status: "Pendiente" },
    ],
  },
];

export const FINANCIAL_CONTEXT_HIGHLIGHTS = [
  {
    id: "fin-1",
    label: "Ingresos brutos (Estado de resultados)",
    budget: "USD 48,60 M",
    actual: "USD 48,50 M",
    variance: "-0,10 M (-0,21%)",
    source: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales",
    classification: "dato_documentado" as const,
  },
  {
    id: "fin-2",
    label: "EBITDA",
    budget: "USD 9,848 M",
    actual: "USD 5,770 M",
    variance: "-4,078 M (-41,41%)",
    source: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales",
    classification: "dato_documentado" as const,
  },
  {
    id: "fin-3",
    label: "Utilidad neta",
    budget: "USD 5,965 M",
    actual: "USD 3,109 M",
    variance: "-2,856 M (-47,89%)",
    source: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales",
    classification: "dato_documentado" as const,
  },
  {
    id: "fin-4",
    label: "Provisión para deudores dudosos (PDD)",
    budget: "USD 0,440 M",
    actual: "USD 1,110 M",
    variance: "+0,670 M (+152,27% calc.)",
    source: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales",
    classification: "dato_documentado" as const,
  },
];
