import { DiscrepancyRecord, SourceTraceabilityRow } from "./types";

export const SOURCE_TRACEABILITY: SourceTraceabilityRow[] = [
  {
    id: "src-01",
    fileName: "R0_CAN_01_Conciliacion_Financiera_Asistida_vFinal.pdf",
    location: "Págs. 1–5 (Secciones 1–12 y Control de aprobación)",
    backedData:
      "Los 7 bloques del AI Canvas R0-CAN-01, arquitectura de dos capas (determinística + OCR/anomalías), límites de autonomía, fases 0–3, KPI propuestos y 8 decisiones pendientes.",
    relatedCanvases: ["R0-CAN-01"],
    classification: "propuesta",
    notes: "Documento maestro de diseño v1.0 (28/11/2026); pendiente de validación organizacional.",
  },
  {
    id: "src-02",
    fileName: "R0_CAN_02_Riesgo_Morosidad_B2B_Priorizacion_Cobranza_vFinal.pdf",
    location: "Págs. 1–5 (Secciones 1–12 y Control de aprobación)",
    backedData:
      "Los 7 bloques del AI Canvas R0-CAN-02, secuencia gradual (aging determinístico → reglas → predictivo condicional), límites de no bloqueo autónomo y fases 0–4.",
    relatedCanvases: ["R0-CAN-02"],
    classification: "propuesta",
    notes: "Aclara explícitamente ausencia de detalle granular de cartera en el Mock Kit.",
  },
  {
    id: "src-03",
    fileName: "R0_CAN_03_Aprobacion_Credito_Liberacion_Pedidos_B2B_vFinal.pdf",
    location: "Págs. 1–5 (Secciones 1–12 y Control de aprobación)",
    backedData:
      "Los 7 bloques del AI Canvas R0-CAN-03, intake digital + expediente único + alertas SLA + OCR documental sin scoring automático de crédito, fases 0–4 y 10 pendientes.",
    relatedCanvases: ["R0-CAN-03"],
    classification: "propuesta",
    notes: "Separa explícitamente homologación (48 h vs ≤4 h) del ciclo firma–despacho (>5 días hábiles vs ≤24 h).",
  },
  {
    id: "src-04",
    fileName: "05_Finanzas_Presupuesto_vs_Real.xlsx",
    location: "Hoja Cuellos_de_botella_y_costos",
    backedData:
      "Cierre contable 7 días vs meta 2 días (impacto est. USD 180.000/año); Mora B2B >90 días 3,4% vs meta 1,2% (impacto est. USD 1.110.000/año, causa raíz manual); Homologación crédito 48 h vs máx. 4 h (impacto est. USD 1.250.000/año).",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02", "R0-CAN-03"],
    classification: "dato_documentado",
    notes: "Los impactos anuales son estimaciones del Mock Kit, no ahorros garantizados ni sumables entre sí.",
  },
  {
    id: "src-05",
    fileName: "05_Finanzas_Presupuesto_vs_Real.xlsx",
    location: "Hoja Resultados_trimestrales e Ingresos_por_producto",
    backedData:
      "Ingresos brutos reales USD 48,50 M (vs USD 47,40 M en Ingresos_por_producto), EBITDA USD 5,770 M (vs 9,848 M), Utilidad neta USD 3,109 M (vs 5,965 M), Provisión deudores dudosos USD 1,110 M real vs USD 0,440 M presupuesto.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02"],
    classification: "dato_documentado",
    notes: "Contiene discrepancia de USD 1,10 M en ingresos totales entre ambas hojas.",
  },
  {
    id: "src-06",
    fileName: "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
    location: "Págs. 1–3 (As-Is, SIPOC y 6M)",
    backedData:
      "Flujo B2B en 5 pasos, ERP legado sin API, 3 hojas locales no sincronizadas (crédito, precios, fletes), 40 min consulta manual por propuesta, espera gerencial 24–48 h, 180–220 pedidos/mes, ciclo firma–despacho >5 días hábiles vs 24 h, ausencia de prueba de domicilio.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-03"],
    classification: "dato_documentado",
  },
  {
    id: "src-07",
    fileName: "R0_Etapa2_Priorizacion_y_Gestion_del_Cambio.md",
    location: "Secciones 1–8 (Método, Matriz y Plan)",
    backedData:
      "Ponderaciones y puntuaciones cualitativas 1–5: R0-CAN-03 (Impacto 4,65 / Esfuerzo 2,85), R0-CAN-01 (4,35 / 3,70), R0-CAN-02 (4,20 / 4,50) y secuencia recomendada de pilotos.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02", "R0-CAN-03"],
    classification: "propuesta",
    notes: "Juicio cualitativo estructurado; no son mediciones estadísticas ni ROI.",
  },
  {
    id: "src-08",
    fileName: "R0_Etapa3_Politica_Corporativa_IA_Responsable_Taranis_Black_v1.1_INTEGRADA.docx",
    location: "Secciones 1–9 (Control documental, principios y reglas)",
    backedData:
      "Principios rectores de IA responsable, clasificación de datos (Pública, Interna, Confidencial/Personal) y prohibiciones de autonomía en crédito, conciliación y cobranza.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02", "R0-CAN-03"],
    classification: "propuesta",
    notes: "Borrador para aprobación; no vigente hasta firma de Dirección General.",
  },
  {
    id: "src-09",
    fileName: "R0_Etapa3_Registro_de_Riesgos_Inventario_IA_y_Plan.xlsx",
    location: "Hojas Registro_de_riesgos e Inventario_de_IA",
    backedData:
      "10 riesgos transversales y específicos (GOV-01 a GOV-10) con probabilidad, impacto y controles; 3 sistemas en inventario inicial (AI-01 a AI-03) clasificados como alto riesgo interno prudencial.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02", "R0-CAN-03"],
    classification: "propuesta",
  },
  {
    id: "src-10",
    fileName: "Revision_Juridica_Internacional_Taranis_Black_v1.1.md",
    location: "Secciones Brasil, UE, Colombia y Marcos internacionales",
    backedData:
      "Aplicación primaria de LGPD (Lei 13.709/2018, art. 20) y ANPD Res. 19/2024; alcance condicionado de GDPR/AI Act (Anexo III) y Ley 1581/1266/Sentencia C-212 de 2026; referencias OECD, UNESCO, NIST y ISO 42001.",
    relatedCanvases: ["R0-CAN-01", "R0-CAN-02", "R0-CAN-03"],
    classification: "dato_documentado",
    notes: "Revisión documental al 28/11/2026; no certifica cumplimiento legal.",
  },
];

export const DISCREPANCIES_REGISTER: DiscrepancyRecord[] = [
  {
    id: "DISC-01",
    title: "Diferencia en ingresos reales totales entre hojas financieras",
    sourceA: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales",
    valueA: "USD 48,50 M",
    sourceB: "05_Finanzas_Presupuesto_vs_Real.xlsx · Ingresos_por_producto",
    valueB: "USD 47,40 M",
    difference: "USD 1,10 M",
    handlingRule:
      "Conservar ambas cifras sin reconciliar por inferencia; confirmar con Finanzas si las hojas usan perímetros, reconocimiento o cortes distintos.",
    status: "Abierta · Por confirmar con Finanzas",
  },
  {
    id: "DISC-02",
    title: "Provisión para deudores dudosos vs. impacto estimado de morosidad",
    sourceA: "05_Finanzas_Presupuesto_vs_Real.xlsx · Resultados_trimestrales (PDD)",
    valueA: "USD 1.110.000 real (vs. USD 440.000 presupuesto)",
    sourceB: "05_Finanzas_Presupuesto_vs_Real.xlsx · Cuellos_de_botella_y_costos",
    valueB: "USD 1.110.000/año impacto estimado de PDD/morosidad",
    difference:
      "Misma cifra (USD 1.110.000) con dos significados contables distintos; no es aditiva ni recuperable por sí sola.",
    handlingRule:
      "No sumar la provisión real y el impacto anual estimado como si fueran impactos independientes, ni interpretar la provisión como recuperación garantizada.",
    status: "Regla de integridad activa en R0-CAN-02",
  },
  {
    id: "DISC-03",
    title: "Tiempo de homologación de crédito vs. ciclo completo firma–despacho",
    sourceA: "05_Finanzas_Presupuesto_vs_Real.xlsx · Cuellos_de_botella_y_costos",
    valueA: "Homologación de crédito: 48 horas vs. meta ≤4 horas",
    sourceB: "06_Descripcion_del_proceso_operativo_SIPOC.pdf",
    valueB: "Ciclo completo firma–despacho: >5 días hábiles vs. meta 24 horas",
    difference:
      "48 h de homologación de crédito frente a >5 días hábiles de ciclo integral: métricas de alcance distinto, no comparables directamente.",
    handlingRule:
      "Reportar como métricas distintas y confirmar su relación en el mapeo de timestamps por etapa; no confundir ambos indicadores.",
    status: "Regla de integridad activa en R0-CAN-03",
  },
  {
    id: "DISC-04",
    title: "No aditividad de impactos anuales estimados entre iniciativas",
    sourceA: "Cuellos_de_botella_y_costos (Cierre + Mora + Crédito)",
    valueA: "USD 180.000 + USD 1.110.000 + USD 1.250.000",
    sourceB: "01_Diagnostico_inicial_e_inventario.md & R0_Etapa2",
    valueB: "Categorías distintas con posible solapamiento contable",
    difference:
      "Suma nominal de USD 2.540.000 no válida como ahorro: los impactos son estimaciones de distinta naturaleza y pueden solaparse.",
    handlingRule:
      "Prohibido sumar impactos reportados como ahorro recuperable total o ROI del portafolio sin validación contable de Finanzas.",
    status: "Restricción metodológica transversal",
  },
];
