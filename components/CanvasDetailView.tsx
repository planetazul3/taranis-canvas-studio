"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertOctagon,
  CheckCircle2,
  ClipboardList,
  FileJson,
  FileText,
  Layers,
  Printer,
  Search,
  ShieldCheck,
} from "lucide-react";
import { CANVASES } from "@/data/canvases";
import { CanvasDocument, CanvasSectionBlock, EpistemicClassification } from "@/data/types";
import { EpistemicBadge } from "./EpistemicBadge";

interface CanvasDetailViewProps {
  activeCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
  initialBlockIndex?: number;
  onSelectCanvas: (code: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03") => void;
  onBlockChange?: (blockIndex: number) => void;
  onExportCanvasJson: (canvas: CanvasDocument) => void;
  onPrintCanvas: () => void;
}

const EPISTEMIC_FILTERS: { value: "all" | EpistemicClassification; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "dato_documentado", label: "Datos documentados" },
  { value: "calculo_derivado", label: "Cálculos derivados" },
  { value: "propuesta", label: "Propuestas" },
  { value: "hipotesis", label: "Hipótesis" },
  { value: "por_confirmar", label: "Por confirmar" },
  { value: "discrepancia", label: "Discrepancias" },
];

function BlockContent({
  block,
  filter,
  query,
}: {
  block: CanvasSectionBlock;
  filter: "all" | EpistemicClassification;
  query: string;
}) {
  const q = query.trim().toLowerCase();

  const filteredItems = block.items.filter((item) => {
    const typeOk = filter === "all" || item.classification === filter;
    const textOk =
      !q ||
      item.text.toLowerCase().includes(q) ||
      (item.sourceRef && item.sourceRef.toLowerCase().includes(q));
    return typeOk && textOk;
  });

  const filteredSubgroups = (block.subgroups ?? []).filter((sg) => {
    const typeOk = filter === "all" || sg.classification === filter;
    const textOk =
      !q ||
      sg.heading.toLowerCase().includes(q) ||
      sg.points.some((p) => p.toLowerCase().includes(q));
    return typeOk && textOk;
  });

  const filteredKpis = (block.kpis ?? []).filter((kpi) => {
    const typeOk = filter === "all" || kpi.classification === filter;
    const textOk =
      !q ||
      [
        kpi.indicator,
        kpi.currentBaseline,
        kpi.target,
        kpi.timeframe,
        kpi.formula,
        kpi.source,
        kpi.owner,
        kpi.pendingValidation ?? "",
      ].some((value) => value.toLowerCase().includes(q));
    return typeOk && textOk;
  });

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-700 uppercase">
              Bloque {block.blockNumber} de 7 · StartSe: {block.titleOriginalPt}
            </span>
            <h3 className="mt-0.5 text-xl font-bold text-slate-900">{block.titleEs}</h3>
          </div>
        </div>
        <p className="mt-1.5 text-sm text-slate-600">{block.summary}</p>
      </div>

      {/* Items list */}
      {filteredItems.length > 0 && (
        <ul className="space-y-3">
          {filteredItems.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EpistemicBadge classification={item.classification} />
                {item.sourceRef && (
                  <span className="break-all font-mono text-[11px] text-slate-500">
                    {item.sourceRef}
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-800">{item.text}</p>
              {item.note && (
                <p className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900">
                  Nota de integridad: {item.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Subgroups (e.g. Block 4 "Cómo resolver CON IA" flow layers) */}
      {filteredSubgroups.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredSubgroups.map((sg) => (
            <div
              key={sg.heading}
              className="print-avoid-break rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 className="text-sm font-bold text-slate-900">{sg.heading}</h4>
                <EpistemicBadge classification={sg.classification} compact />
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {sg.points
                  .filter((p) => !q || p.toLowerCase().includes(q))
                  .map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* KPI Table for Block 2 */}
      {filteredKpis.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-900">
            Ficha de indicadores de éxito (KPI)
            {(filter !== "all" || q) && (
              <span className="ml-2 font-mono text-xs font-semibold text-blue-700">
                {filteredKpis.length} de {block.kpis?.length ?? 0}
              </span>
            )}
          </h4>
          <div
            tabIndex={0}
            role="region"
            aria-label={`Tabla de KPI de ${block.titleEs}`}
            className="table-wrapper"
          >
            <table className="responsive-table">
              <thead>
                <tr>
                  <th scope="col">Indicador</th>
                  <th scope="col">Situación actual</th>
                  <th scope="col">Objetivo</th>
                  <th scope="col">Plazo</th>
                  <th scope="col">Fuente</th>
                  <th scope="col">Responsable</th>
                  <th scope="col">Tipo</th>
                </tr>
              </thead>
              <tbody>
                {filteredKpis.map((kpi) => (
                  <tr key={kpi.id}>
                    <th scope="row">
                      <div>{kpi.indicator}</div>
                      <div className="mt-1 text-xs font-normal text-slate-500">
                        Fórmula: {kpi.formula}
                      </div>
                      {kpi.pendingValidation && (
                        <div className="mt-1 text-xs font-medium text-amber-800">
                          Pendiente: {kpi.pendingValidation}
                        </div>
                      )}
                    </th>
                    <td data-label="Situación actual" className="font-mono text-xs font-semibold">
                      {kpi.currentBaseline}
                    </td>
                    <td data-label="Objetivo" className="font-mono text-xs font-semibold text-blue-700">
                      {kpi.target}
                    </td>
                    <td data-label="Plazo" className="text-xs text-slate-700">
                      {kpi.timeframe}
                    </td>
                    <td data-label="Fuente" className="text-xs text-slate-700">
                      {kpi.source}
                    </td>
                    <td data-label="Responsable" className="text-xs text-slate-700">
                      {kpi.owner}
                    </td>
                    <td data-label="Tipo">
                      <EpistemicBadge classification={kpi.classification} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.complementaryKpis && (
            <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
              {block.complementaryKpis}
            </p>
          )}
        </div>
      )}

      {filteredItems.length === 0 &&
        filteredSubgroups.length === 0 &&
        filteredKpis.length === 0 && (
          <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Ningún elemento de este bloque coincide con el filtro o búsqueda actual.
          </p>
        )}
    </div>
  );
}

export function CanvasDetailView({
  activeCode,
  initialBlockIndex = 0,
  onSelectCanvas,
  onBlockChange,
  onExportCanvasJson,
  onPrintCanvas,
}: CanvasDetailViewProps) {
  const canvas = CANVASES.find((c) => c.code === activeCode) ?? CANVASES[0];
  const [selectedBlockIdx, setSelectedBlockIdx] = useState(initialBlockIndex);
  const [showAllBlocks, setShowAllBlocks] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | EpistemicClassification>("all");
  const [query, setQuery] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setSelectedBlockIdx(initialBlockIndex);
  }, [activeCode, initialBlockIndex]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = canvas.blocks.length;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedBlockIdx(nextIdx);
      onBlockChange?.(nextIdx);
      const nextBtn = tabRefs.current[nextIdx];
      nextBtn?.focus();
      nextBtn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Canvas Switcher & Export Bar */}
      <div className="no-print flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Seleccionar AI Canvas">
          {CANVASES.map((c) => {
            const active = c.code === canvas.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  onSelectCanvas(c.code);
                  setSelectedBlockIdx(0);
                }}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "border-blue-600 bg-[#0A1931] text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50/40"
                }`}
              >
                <span className="font-mono">{c.code}</span>
                <span className="hidden sm:inline">· {c.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllBlocks((prev) => !prev)}
            aria-pressed={showAllBlocks}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              showAllBlocks
                ? "border-blue-600 bg-blue-50 text-blue-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showAllBlocks ? "Vista por pestañas" : "Ver los 7 bloques juntos"}</span>
          </button>

          <button
            type="button"
            onClick={() => onExportCanvasJson(canvas)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <FileJson className="h-3.5 w-3.5 text-cyan-600" aria-hidden="true" />
            <span>Exportar JSON</span>
          </button>

          <button
            type="button"
            onClick={onPrintCanvas}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exportar PDF ({canvas.code})</span>
          </button>
        </div>
      </div>

      {/* Canvas Header Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#0A1931] px-2.5 py-1 font-mono text-xs font-bold text-white">
                {canvas.code}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {canvas.version}
              </span>
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {canvas.documentStatus}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{canvas.title}</h2>
            <p className="text-xs font-medium text-slate-500">
              {canvas.organization} · {canvas.program} · Corte: {canvas.date}
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              {canvas.executiveSummary}
            </p>
            <p className="text-xs text-slate-500">
              <strong>Enfoque técnico:</strong> {canvas.aiType}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-blue-200 bg-blue-50/70 p-4 lg:w-80">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wide text-blue-900 uppercase">
                KPI Principal Documentado
              </span>
              <EpistemicBadge
                classification={canvas.headlineMetric.classification}
                compact
              />
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-700">
              {canvas.headlineMetric.label}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-xl font-bold text-slate-900">
                {canvas.headlineMetric.current}
              </span>
              <span className="text-xs text-slate-500">→</span>
              <span className="font-mono text-base font-bold text-blue-700">
                {canvas.headlineMetric.target}
              </span>
            </div>
            <p className="mt-2 text-xs leading-snug text-slate-600">
              {canvas.headlineMetric.context}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search inside Canvas */}
      <div className="no-print flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filtrar contenido dentro de ${canvas.code}...`}
            aria-label={`Buscar dentro de ${canvas.code}`}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {EPISTEMIC_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setTypeFilter(f.value)}
              aria-pressed={typeFilter === f.value}
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                typeFilter === f.value
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Seven Blocks Interactive Tabs (screen) + Full 7 Blocks (print or toggle) */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        {!showAllBlocks && (
          <div className="no-print">
            <div
              role="tablist"
              aria-label={`Siete bloques de ${canvas.code}`}
              className="canvas-tablist px-3 pt-2"
            >
              {canvas.blocks.map((b, idx) => {
                const selected = idx === selectedBlockIdx;
                return (
                  <button
                    key={b.blockKey}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${canvas.code}-${b.blockKey}`}
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${canvas.code}-${b.blockKey}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setSelectedBlockIdx(idx);
                      onBlockChange?.(idx);
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="canvas-tab px-3.5 py-3 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900 sm:text-sm"
                  >
                    {b.titleEs}
                  </button>
                );
              })}
            </div>

            {canvas.blocks.map((b, idx) => {
              const isSelected = idx === selectedBlockIdx;
              return (
                <div
                  key={b.blockKey}
                  id={`panel-${canvas.code}-${b.blockKey}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${canvas.code}-${b.blockKey}`}
                  hidden={!isSelected}
                  tabIndex={isSelected ? 0 : undefined}
                  className="p-5 sm:p-6"
                >
                  <BlockContent block={b} filter={typeFilter} query={query} />
                </div>
              );
            })}
          </div>
        )}

        {/* Full 7-block view on screen when toggled ON (respects active filters) */}
        {showAllBlocks && (
          <div className="no-print space-y-8 p-5 sm:p-6">
            {canvas.blocks.map((b) => (
              <div
                key={b.blockKey}
                className="print-avoid-break rounded-xl border border-slate-200 bg-white p-5"
              >
                <BlockContent block={b} filter={typeFilter} query={query} />
              </div>
            ))}
          </div>
        )}

        {/* Print-only complete view: always all 7 blocks, unfiltered, so PDF export is complete */}
        <div className="print-only hidden space-y-8 p-5 sm:p-6">
          <div className="border-b-2 border-slate-900 pb-3">
            <p className="font-mono text-xs font-bold text-slate-900">
              {canvas.code} · {canvas.title}
            </p>
            <p className="text-xs text-slate-600">
              {canvas.program} · {canvas.version} · Corte: {canvas.date}
            </p>
          </div>
          {canvas.blocks.map((b) => (
            <div
              key={b.blockKey}
              className="print-avoid-break rounded-xl border border-slate-200 bg-white p-5"
            >
              <BlockContent block={b} filter="all" query="" />
            </div>
          ))}
        </div>
      </section>

      {/* Risks, Non-Negotiable Limits & Implementation Phases */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Risks & Human Supervision */}
        <section className="print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">
              Riesgos, controles y supervisión humana obligatoria
            </h3>
          </div>

          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-900 uppercase">
              <AlertOctagon className="h-4 w-4 text-rose-700" aria-hidden="true" />
              <span>Límites no negociables de autonomía</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-rose-950">
              {canvas.nonNegotiableLimits.map((limit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-700" />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-4 space-y-3">
            {canvas.risksAndControls.map((rc) => (
              <li key={rc.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{rc.risk}</span>
                  <EpistemicBadge classification={rc.classification} compact />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  <strong>Control propuesto:</strong> {rc.control}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Phases + Pending Decisions */}
        <div className="space-y-6">
          <section className="print-avoid-break rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                Plan de implementación por fases (propuesto)
              </h3>
            </div>
            <ol className="mt-4 space-y-3">
              {canvas.implementationPhases.map((ph) => (
                <li
                  key={ph.phase}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#0A1931] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {ph.phase}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{ph.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {ph.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="print-avoid-break rounded-2xl border border-amber-200 bg-amber-50/40 p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                Decisiones requeridas y pendientes de validación ({canvas.pendingDecisions.length})
              </h3>
            </div>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-800">
              {canvas.pendingDecisions.map((dec, idx) => (
                <li key={idx}>{dec}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      {/* Traceability & Approval Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="print-avoid-break min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">
              Fuentes documentales y límites de evidencia
            </h3>
          </div>
          <ul className="mt-3 space-y-2 text-xs text-slate-700">
            {canvas.traceabilityNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span className="min-w-0 break-words">{note}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase">
              Archivos fuente asociados
            </p>
            <div className="mt-2 flex min-w-0 flex-wrap gap-1.5">
              {canvas.sourceFiles.map((sf) => (
                <span
                  key={sf}
                  className="max-w-full min-w-0 rounded-md border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-[11px] break-all text-slate-700"
                >
                  {sf}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="print-avoid-break min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Control de aprobación</h3>
          <p className="mt-1 text-xs text-slate-600">
            Estado de designación formal de autoridades en Taranis Black.
          </p>
          <div className="table-wrapper mt-4">
            <table className="responsive-table">
              <thead>
                <tr>
                  <th scope="col">Rol</th>
                  <th scope="col">Nombre / cargo</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {canvas.approvalControl.map((row) => (
                  <tr key={row.role}>
                    <th scope="row" className="text-xs">
                      {row.role}
                    </th>
                    <td data-label="Nombre / cargo" className="text-xs text-slate-700">
                      {row.assignee}
                    </td>
                    <td data-label="Estado">
                      <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
