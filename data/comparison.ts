export interface ComparisonRow {
  canvasCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
  title: string;
  problemSummary: string;
  documentedImpact: string;
  qualitativeImpactScore: string;
  qualitativeEffortScore: string;
  recommendedSequence: string;
  neededData: string;
  aiType: string;
  keyRisks: string;
  dependencies: string;
  validationStatus: string;
}

export const PRIORITIZATION_METHODOLOGY = {
  source: "R0_Etapa2_Priorizacion_y_Gestion_del_Cambio.md y R0_Etapa2_Matriz_Priorizacion_KPI_y_Gestion_del_Cambio.xlsx",
  nature:
    "Evaluación cualitativa estructurada en escala de 1 a 5. NO son mediciones estadísticas, estimaciones de costo de proyecto, ni resultados de piloto.",
  impactWeights:
    "Impacto (1–5): impacto financiero (35%), severidad operativa (30%), efecto en cliente/estrategia (20%) y claridad de evidencia/proceso (15%).",
  effortWeights:
    "Esfuerzo (1–5, donde 1 es menor esfuerzo y 5 mayor): disponibilidad de datos (25%), complejidad de integración (25%), cambio de proceso (20%), gobernanza/control (15%) e implementación (15%).",
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    canvasCode: "R0-CAN-03",
    title: "Aprobación de crédito y liberación controlada de pedidos B2B",
    problemSummary:
      "Homologación de crédito tarda 48 h vs. meta ≤4 h; ~40 min de consulta manual (ERP sin API, Serasa, Excel local) y espera gerencial de 24–48 h en 180–220 pedidos/mes. Ciclo integral firma–despacho >5 días hábiles vs. 24 h.",
    documentedImpact:
      "USD 1.250.000/año estimados en pedidos cancelados (Mock Kit; conteo/tasa de pedidos por confirmar; no equivale a ahorro garantizado).",
    qualitativeImpactScore: "4,65 / 5 (cualitativo ponderado)",
    qualitativeEffortScore: "2,85 / 5 (menor esfuerzo relativo en fase 1 de flujo)",
    recommendedSequence: "Prioridad 1 — Piloto de flujo y SLA (intake + expediente + OCR de apoyo)",
    neededData:
      "Propuesta firmada PDF, identificación y prueba de domicilio, historial ERP, consulta Serasa, tablas locales y timestamps por etapa (por instrumentar).",
    aiType:
      "Flujo estructurado + reglas determinísticas + OCR/IA documental para extracción y detección de inconsistencias (sin scoring crediticio autónomo).",
    keyRisks:
      "Decisión crediticia automatizada (prohibida), OCR erróneo, consulta Serasa sin licencia/finalidad validada, hojas no sincronizadas y art. 20 LGPD.",
    dependencies:
      "Política de crédito y atribuciones confirmadas, autorización/licencia Serasa, instrumentación de timestamps y diseño de formulario único.",
    validationStatus:
      "Diseño propuesto · Pendiente de validación organizacional (5 roles de aprobación por designar).",
  },
  {
    canvasCode: "R0-CAN-01",
    title: "Conciliación financiera asistida y control de excepciones",
    problemSummary:
      "Cierre contable de 7 días laborables frente a meta de 2 días por intercambio manual entre 3 hojas locales no sincronizadas (crédito, precios, fletes) y ERP legado sin API.",
    documentedImpact:
      "USD 180.000/año estimados en horas extra y auditorías (Mock Kit; no es ahorro garantizado).",
    qualitativeImpactScore: "4,35 / 5 (cualitativo ponderado)",
    qualitativeEffortScore: "3,70 / 5 (requiere estandarización previa de archivos)",
    recommendedSequence: "Prioridad 2 — Frente fundacional en paralelo (reglas determinísticas primero)",
    neededData:
      "Exportaciones autorizadas del ERP, hojas de control de crédito, precios y fletes, facturas, boletos y comprobantes bancarios.",
    aiType:
      "Solución híbrida: normalización y motor de reglas determinísticas (capa 1) + OCR documental y detección de anomalías (capa 2 acotada).",
    keyRisks:
      "Asiento o ajuste incorrecto, datos/hojas desactualizadas, errores OCR o de clasificación de anomalías, alteración de registros (prohibida escritura contable).",
    dependencies:
      "Inventario y diccionario de datos, definición formal de inicio/fin del cierre, segregación de funciones y aprobación del Controller.",
    validationStatus:
      "Diseño propuesto · Pendiente de validación organizacional (4 roles de aprobación por designar).",
  },
  {
    canvasCode: "R0-CAN-02",
    title: "Riesgo de morosidad B2B y priorización de cobranza",
    problemSummary:
      "Cobranza manual por correo; morosidad B2B >90 días de 3,4% de ingresos vs. meta 1,2%; provisión real PDD USD 1,11 M vs. USD 0,44 M presupuesto (+USD 670.000). Sin detalle granular de cartera disponible en el kit.",
    documentedImpact:
      "USD 1.110.000/año impacto estimado de PDD/morosidad (NO sumar a provisión real USD 1,11 M; sin garantía de recuperación).",
    qualitativeImpactScore: "4,20 / 5 (cualitativo ponderado)",
    qualitativeEffortScore: "4,50 / 5 (mayor esfuerzo por ausencia de datos granulares confirmados)",
    recommendedSequence: "Prioridad 3 — Diagnóstico de datos, conciliación de pagos y aging primero",
    neededData:
      "Cartera granular por cliente/factura/vencimiento, pagos aplicados, notas de crédito, disputas, promesas de pago e historial de gestiones (existencia por confirmar).",
    aiType:
      "Analítica descriptiva + reglas explicables de segmentación; IA generativa para resúmenes con citas; predictivo opcional solo si existe histórico válido.",
    keyRisks:
      "Pagos no aplicados o disputas excluidas, sesgo/discriminación por proxies, predicción inestable sin etiquetas confiables, bloqueo autónomo (prohibido).",
    dependencies:
      "Confirmación de fuentes oficiales de CxC y pagos, definición de denominador de mora >90 días, validación de suficiencia histórica.",
    validationStatus:
      "Diseño propuesto · Pendiente de validación organizacional (4 roles de aprobación por designar).",
  },
];
