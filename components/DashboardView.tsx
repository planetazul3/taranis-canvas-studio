"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckSquare,
  FileJson,
  FileSpreadsheet,
  Filter,
  Printer,
  Search,
  ShieldAlert,
} from "lucide-react";
import { CANVASES, FINANCIAL_CONTEXT_HIGHLIGHTS, PROJECT_META } from "@/data/canvases";
import { DISCREPANCIES_REGISTER } from "@/data/sources";
import { EpistemicClassification } from "@/data/types";
import { EPISTEMIC_META, EpistemicBadge } from "./EpistemicBadge";
import { ActiveRoute } from "./Navbar";

interface DashboardViewProps {
  onOpenCanvas: (
    code: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03",
    blockIndex?: number
  ) => void;
  onNavigate: (route: ActiveRoute) => void;
  onPrint: () => void;
  onExportAllJson: () => void;
}

const FILTER_OPTIONS: { value: "all" | EpistemicClassification; label: string }[] = [
  { value: "all", label: "Todos los tipos" },
  { value: "dato_documentado", label: "Datos documentados" },
  { value: "calculo_derivado", label: "Cálculos derivados" },
  { value: "propuesta", label: "Propuestas" },
  { value: "hipotesis", label: "Hipótesis" },
  { value: "por_confirmar", label: "Por confirmar" },
  { value: "discrepancia", label: "Discrepancias" },
];

export function DashboardView({
  onOpenCanvas,
  onNavigate,
  onPrint,
  onExportAllJson,
}: DashboardViewProps) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | EpistemicClassification>("all");

  const searchHits = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed && typeFilter === "all") return [];

    const hits: {
      canvasCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
      canvasTitle: string;
      blockNumber: number;
      blockTitle: string;
      text: string;
      classification: EpistemicClassification;
      sourceRef?: string;
    }[] = [];

    for (const canvas of CANVASES) {
      for (const block of canvas.blocks) {
        for (const item of block.items) {
          const matchesType = typeFilter === "all" || item.classification === typeFilter;
          const matchesText =
            !trimmed ||
            item.text.toLowerCase().includes(trimmed) ||
            block.titleEs.toLowerCase().includes(trimmed) ||
            canvas.title.toLowerCase().includes(trimmed);
          if (matchesType && matchesText) {
            hits.push({
              canvasCode: canvas.code,
              canvasTitle: canvas.shortTitle,
              blockNumber: block.blockNumber,
              blockTitle: block.titleEs,
              text: item.text,
              classification: item.classification,
              sourceRef: item.sourceRef,
            });
          }
        }
        if (block.subgroups) {
          for (const sg of block.subgroups) {
            const matchesType = typeFilter === "all" || sg.classification === typeFilter;
            for (const pt of sg.points) {
              const matchesText =
                !trimmed ||
                pt.toLowerCase().includes(trimmed) ||
                sg.heading.toLowerCase().includes(trimmed);
              if (matchesType && matchesText) {
                hits.push({
                  canvasCode: canvas.code,
                  canvasTitle: canvas.shortTitle,
                  blockNumber: block.blockNumber,
                  blockTitle: `${block.titleEs} · ${sg.heading}`,
                  text: pt,
                  classification: sg.classification,
                });
              }
            }
          }
        }
        if (block.kpis) {
          for (const kpi of block.kpis) {
            const matchesType = typeFilter === "all" || kpi.classification === typeFilter;
            const haystack = [
              kpi.indicator,
              kpi.currentBaseline,
              kpi.target,
              kpi.timeframe,
              kpi.formula,
              kpi.source,
              kpi.owner,
              kpi.pendingValidation ?? "",
            ];
            const matchesText =
              !trimmed || haystack.some((value) => value.toLowerCase().includes(trimmed));
            if (matchesType && matchesText) {
              hits.push({
                canvasCode: canvas.code,
                canvasTitle: canvas.shortTitle,
                blockNumber: block.blockNumber,
                blockTitle: `${block.titleEs} · KPI`,
                text: `${kpi.indicator}: ${kpi.currentBaseline} → ${kpi.target}. Fuente: ${kpi.source}. Responsable: ${kpi.owner}.`,
                classification: kpi.classification,
                sourceRef: kpi.source,
              });
            }
          }
        }
      }
    }
    return hits.slice(0, 18);
  }, [query, typeFilter]);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#061021] via-[#0B1D3A] to-[#102A54] p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 text-blue-100">
                {PROJECT_META.program}
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-cyan-100">
                {PROJECT_META.track}
              </span>
              <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-amber-100">
                Corte: {PROJECT_META.cutoffDate}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {PROJECT_META.company} — {PROJECT_META.product}
            </h1>
            <p className="text-sm font-medium text-blue-200">{PROJECT_META.stage}</p>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              {PROJECT_META.executiveDescription}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-semibold tracking-wider text-blue-200 uppercase">
                Estado documental general
              </p>
              <p className="mt-1 text-xs font-medium text-white">
                {PROJECT_META.overallStatus}
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Imprimir vista ejecutiva</span>
              </button>
              <button
                type="button"
                onClick={onExportAllJson}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <FileJson className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>JSON</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Financial & Discrepancy Alert Strip */}
      <section aria-labelledby="financial-context-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="financial-context-heading"
              className="text-base font-bold text-slate-900 sm:text-lg"
            >
              Línea base financiera documentada (Mock Kit)
            </h2>
            <p className="text-xs text-slate-600">
              Cifras literales de{" "}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px]">
                05_Finanzas_Presupuesto_vs_Real.xlsx
              </code>
              . Los impactos de cuellos de botella no son ahorros garantizados ni sumables entre sí.
            </p>
          </div>
          <EpistemicBadge classification="dato_documentado" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FINANCIAL_CONTEXT_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="print-avoid-break rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <p className="text-xs font-semibold text-slate-500">{item.label}</p>
              <p className="mt-1.5 font-mono text-xl font-bold text-slate-900">
                {item.actual}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs">
                <span className="text-slate-600">Presup.: {item.budget}</span>
                <span className="font-mono font-semibold text-rose-700">
                  {item.variance}
                </span>
              </div>
              <p className="mt-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                {item.source}
              </p>
            </div>
          ))}
        </div>

        {/* Discrepancy & Integrity Banner */}
        <div className="print-avoid-break rounded-xl border border-rose-200 bg-rose-50/70 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-rose-700"
              aria-hidden="true"
            />
            <div className="space-y-1 text-xs text-rose-950 sm:text-sm">
              <p className="font-bold">
                Discrepancias e integridad contable preservadas ({DISCREPANCIES_REGISTER.length} registros)
              </p>
              <p>
                <strong>Ingresos reales:</strong>{" "}
                <span className="font-mono">USD 48,50 M</span> en{" "}
                <span className="font-mono">Resultados_trimestrales</span> vs.{" "}
                <span className="font-mono">USD 47,40 M</span> en{" "}
                <span className="font-mono">Ingresos_por_producto</span> (diferencia de{" "}
                <span className="font-mono">USD 1,10 M</span> por confirmar con Finanzas). Además,
                no sumar PDD real (<span className="font-mono">USD 1,11 M</span>) con impacto
                estimado de morosidad ni confundir homologación de crédito (48 h) con ciclo
                firma–despacho (&gt;5 días hábiles).
              </p>
              <button
                type="button"
                onClick={() => onNavigate("sources")}
                className="no-print inline-flex items-center gap-1 font-semibold text-rose-800 underline decoration-rose-400 underline-offset-2 hover:text-rose-950"
              >
                <span>Ver registro completo de discrepancias y fuentes</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Search & Epistemic Filter */}
      <section
        aria-label="Buscador y filtro por tipo de información"
        className="no-print rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar en los 3 AI Canvas (ej. Serasa, 48 horas, LGPD, ERP sin API, Por confirmar)..."
              aria-label="Buscar contenido en los tres AI Canvas"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="mr-1 h-4 w-4 text-slate-500" aria-hidden="true" />
            {FILTER_OPTIONS.map((opt) => {
              const active = typeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTypeFilter(opt.value)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {(query.trim() !== "" || typeFilter !== "all") && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-600" aria-live="polite">
                Coincidencias encontradas: {searchHits.length}
                {searchHits.length === 18 ? " (mostrando primeras 18)" : ""}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTypeFilter("all");
                }}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
            {searchHits.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                No se encontraron elementos con los criterios seleccionados.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {searchHits.map((hit, idx) => (
                  <li key={`${hit.canvasCode}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => onOpenCanvas(hit.canvasCode, hit.blockNumber - 1)}
                      className="flex h-full w-full flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-blue-400 hover:bg-blue-50/40"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-blue-700">
                            {hit.canvasCode} · {hit.blockTitle}
                          </span>
                          <EpistemicBadge classification={hit.classification} compact />
                        </div>
                        <p className="line-clamp-2 text-xs text-slate-700">{hit.text}</p>
                      </div>
                      {hit.sourceRef && (
                        <p className="mt-2 break-all text-[11px] text-slate-500">{hit.sourceRef}</p>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Three AI Canvas Cards */}
      <section aria-labelledby="canvases-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="canvases-heading" className="text-base font-bold text-slate-900 sm:text-lg">
              Tres AI Canvas del proyecto (7 bloques StartSe)
            </h2>
            <p className="text-xs text-slate-600">
              Cada iniciativa conserva los 7 bloques originales, límites de autonomía humana y
              pendientes de validación organizacional.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("comparator")}
            className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>Comparar las 3 iniciativas</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CANVASES.map((canvas) => (
            <article
              key={canvas.code}
              className="print-avoid-break flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0A1931] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {canvas.code}
                  </span>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">
                    Prioridad #{canvas.priorityOrder} (Etapa 2)
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold leading-snug text-slate-900">
                    {canvas.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {canvas.executiveSummary}
                  </p>
                </div>

                {/* Headline KPI box */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                      {canvas.headlineMetric.label}
                    </span>
                    <EpistemicBadge
                      classification={canvas.headlineMetric.classification}
                      compact
                    />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-lg font-bold text-slate-900">
                      {canvas.headlineMetric.current}
                    </span>
                    <span className="text-xs font-medium text-slate-500">→ Meta:</span>
                    <span className="font-mono text-sm font-bold text-blue-700">
                      {canvas.headlineMetric.target}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-600">
                    {canvas.headlineMetric.context}
                  </p>
                </div>

                {/* Governance & Status */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-amber-950">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Estado:</strong> {canvas.documentStatus}.{" "}
                      {canvas.pendingDecisions.length} decisiones pendientes.
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Impacto cualit.: {canvas.qualitativeScores.impact.toFixed(2)}/5</span>
                    <span>Esfuerzo cualit.: {canvas.qualitativeScores.effort.toFixed(2)}/5</span>
                  </div>
                </div>
              </div>

              <div className="no-print mt-5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenCanvas(canvas.code, 0)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A1931] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <span>Explorar los 7 bloques del Canvas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Summary of Opportunities & Documentary Health Table */}
      <section aria-labelledby="summary-table-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2
            id="summary-table-heading"
            className="text-base font-bold text-slate-900 sm:text-lg"
          >
            Resumen de oportunidades y estado documental
          </h2>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="summary-table-heading"
          className="table-wrapper"
        >
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">Código</th>
                <th scope="col">Iniciativa</th>
                <th scope="col">Línea base → Meta</th>
                <th scope="col">Secuencia Etapa 2</th>
                <th scope="col">Aprobaciones</th>
                <th scope="col">Estado documental</th>
              </tr>
            </thead>
            <tbody>
              {CANVASES.map((c) => (
                <tr key={c.code}>
                  <th scope="row" className="font-mono text-xs text-blue-800">
                    {c.code}
                  </th>
                  <td data-label="Iniciativa" className="font-medium text-slate-900">
                    {c.title}
                  </td>
                  <td data-label="Línea base → Meta" className="font-mono text-xs text-slate-700">
                    {c.headlineMetric.current} → {c.headlineMetric.target}
                  </td>
                  <td data-label="Secuencia Etapa 2" className="text-xs text-slate-700">
                    {c.qualitativeScores.decision}
                  </td>
                  <td data-label="Aprobaciones" className="text-xs text-slate-700">
                    {c.approvalControl.filter((row) => row.status === "Pendiente").length} de{" "}
                    {c.approvalControl.length} roles pendientes
                  </td>
                  <td data-label="Estado documental">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                      <CheckSquare className="h-3 w-3" aria-hidden="true" />
                      Diseño propuesto
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Epistemic Legend */}
      <section aria-labelledby="legend-heading" className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 id="legend-heading" className="text-sm font-bold text-slate-900">
          Criterio de fidelidad y etiquetado epistémico
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(EPISTEMIC_META) as EpistemicClassification[]).map((key) => (
            <div key={key} className="flex items-start gap-2.5 text-xs">
              <div className="shrink-0 pt-0.5">
                <EpistemicBadge classification={key} compact />
              </div>
              <p className="text-slate-600">{EPISTEMIC_META[key].description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
