"use client";

import { AlertTriangle, ArrowRight, GitCompareArrows, Info } from "lucide-react";
import { COMPARISON_ROWS, PRIORITIZATION_METHODOLOGY } from "@/data/comparison";
import { EpistemicBadge } from "./EpistemicBadge";

interface ComparatorViewProps {
  onOpenCanvas: (code: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03") => void;
}

export function ComparatorView({ onOpenCanvas }: ComparatorViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <GitCompareArrows className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Comparador de iniciativas (Ruta 0 · Etapa 1 y Etapa 2)
            </h2>
          </div>
          <EpistemicBadge classification="propuesta" />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Comparación estructurada de los tres casos de uso de Taranis Black en Finanzas y
          Operaciones a partir de los Canvas documentados y la matriz de priorización de
          Etapa 2.
        </p>

        {/* Explicit Methodology Disclaimer */}
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-slate-800">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <div className="min-w-0 space-y-1 break-words">
              <p className="font-bold text-blue-950">
                Naturaleza de las puntuaciones de impacto y complejidad ({PRIORITIZATION_METHODOLOGY.source})
              </p>
              <p>{PRIORITIZATION_METHODOLOGY.nature}</p>
              <p>
                <strong>{PRIORITIZATION_METHODOLOGY.impactWeights}</strong>{" "}
                {PRIORITIZATION_METHODOLOGY.effortWeights}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Priority Summary Cards */}
      <section aria-label="Secuencia recomendada" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {COMPARISON_ROWS.map((row, idx) => (
          <article
            key={row.canvasCode}
            className="print-avoid-break flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#0A1931] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {row.canvasCode}
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                  Orden #{idx + 1}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{row.title}</h3>
              <p className="text-xs font-semibold text-blue-700">
                {row.recommendedSequence}
              </p>

              <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">
                    Impacto (cualit.)
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {row.qualitativeImpactScore}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">
                    Complejidad / Esfuerzo
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {row.qualitativeEffortScore}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenCanvas(row.canvasCode)}
              className="no-print mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-700"
            >
              <span>Abrir {row.canvasCode}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </article>
        ))}
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section aria-labelledby="matrix-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="matrix-heading" className="text-base font-bold text-slate-900 sm:text-lg">
            Matriz comparativa integral
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-rose-800">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>No sumar impactos financieros entre iniciativas.</span>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="matrix-heading"
          className="table-wrapper"
        >
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">Dimensión</th>
                <th scope="col">R0-CAN-03 · Crédito B2B (Prioridad 1)</th>
                <th scope="col">R0-CAN-01 · Conciliación (Prioridad 2)</th>
                <th scope="col">R0-CAN-02 · Morosidad B2B (Prioridad 3)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Problema</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].problemSummary}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].problemSummary}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].problemSummary}
                </td>
              </tr>
              <tr>
                <th scope="row">Impacto esperado (documentado)</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].documentedImpact}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].documentedImpact}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].documentedImpact}
                </td>
              </tr>
              <tr>
                <th scope="row">Puntuación cualitativa (Etapa 2)</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="font-mono text-xs">
                  Impacto: {COMPARISON_ROWS[0].qualitativeImpactScore}
                  <br />
                  Esfuerzo: {COMPARISON_ROWS[0].qualitativeEffortScore}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="font-mono text-xs">
                  Impacto: {COMPARISON_ROWS[1].qualitativeImpactScore}
                  <br />
                  Esfuerzo: {COMPARISON_ROWS[1].qualitativeEffortScore}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="font-mono text-xs">
                  Impacto: {COMPARISON_ROWS[2].qualitativeImpactScore}
                  <br />
                  Esfuerzo: {COMPARISON_ROWS[2].qualitativeEffortScore}
                </td>
              </tr>
              <tr>
                <th scope="row">Datos necesarios</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].neededData}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].neededData}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].neededData}
                </td>
              </tr>
              <tr>
                <th scope="row">Tipo de IA</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].aiType}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].aiType}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].aiType}
                </td>
              </tr>
              <tr>
                <th scope="row">Riesgos clave</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].keyRisks}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].keyRisks}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].keyRisks}
                </td>
              </tr>
              <tr>
                <th scope="row">Dependencias</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[0].dependencies}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[1].dependencies}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed">
                  {COMPARISON_ROWS[2].dependencies}
                </td>
              </tr>
              <tr>
                <th scope="row">Estado de validación</th>
                <td data-label="R0-CAN-03 · Crédito B2B" className="text-xs leading-relaxed font-medium text-amber-900">
                  {COMPARISON_ROWS[0].validationStatus}
                </td>
                <td data-label="R0-CAN-01 · Conciliación" className="text-xs leading-relaxed font-medium text-amber-900">
                  {COMPARISON_ROWS[1].validationStatus}
                </td>
                <td data-label="R0-CAN-02 · Morosidad B2B" className="text-xs leading-relaxed font-medium text-amber-900">
                  {COMPARISON_ROWS[2].validationStatus}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
