"use client";

import { useState } from "react";
import { AlertTriangle, BookOpenCheck, Search } from "lucide-react";
import { DISCREPANCIES_REGISTER, SOURCE_TRACEABILITY } from "@/data/sources";
import { EpistemicClassification } from "@/data/types";
import { EpistemicBadge } from "./EpistemicBadge";

export function SourcesView() {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState<"all" | EpistemicClassification>("all");

  const filteredSources = SOURCE_TRACEABILITY.filter((row) => {
    const typeOk = classFilter === "all" || row.classification === classFilter;
    const q = query.trim().toLowerCase();
    const textOk =
      !q ||
      row.fileName.toLowerCase().includes(q) ||
      row.location.toLowerCase().includes(q) ||
      row.backedData.toLowerCase().includes(q) ||
      row.relatedCanvases.some((c) => c.toLowerCase().includes(q));
    return typeOk && textOk;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2.5">
          <BookOpenCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Fuentes documentales y trazabilidad
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Cada cifra, proceso, riesgo y marco normativo presentado en Taranis Black | AI
          Canvas Studio está vinculado directamente a los archivos del proyecto inspeccionados
          localmente, separando datos verificados de propuestas, hipótesis y discrepancias.
        </p>
      </section>

      {/* Discrepancies & Integrity Rules Register */}
      <section aria-labelledby="discrepancies-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-rose-700" aria-hidden="true" />
          <h3
            id="discrepancies-heading"
            className="text-base font-bold text-slate-900 sm:text-lg"
          >
            Registro de discrepancias e inconsistencias conservadas
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {DISCREPANCIES_REGISTER.map((d) => (
            <article
              key={d.id}
              className="print-avoid-break min-w-0 rounded-2xl border border-rose-200 bg-rose-50/40 p-5 break-words"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-rose-800 px-2 py-0.5 font-mono text-xs font-bold text-white">
                  {d.id}
                </span>
                <span className="min-w-0 text-xs font-semibold break-words text-rose-900">
                  {d.status}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-slate-900">{d.title}</h4>
              <div className="mt-3 space-y-1.5 rounded-xl border border-rose-200/70 bg-white p-3 text-xs">
                <p>
                  <strong>Fuente A ({d.sourceA}):</strong>{" "}
                  <span className="font-mono font-semibold text-slate-900">{d.valueA}</span>
                </p>
                <p>
                  <strong>Fuente B ({d.sourceB}):</strong>{" "}
                  <span className="font-mono font-semibold text-slate-900">{d.valueB}</span>
                </p>
                <p>
                  <strong>Diferencia / Relación:</strong>{" "}
                  <span className="font-mono font-bold text-rose-700">{d.difference}</span>
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-800">
                <strong>Criterio de fidelidad:</strong> {d.handlingRule}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Traceability Table */}
      <section aria-labelledby="sources-table-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3
            id="sources-table-heading"
            className="text-base font-bold text-slate-900 sm:text-lg"
          >
            Matriz de trazabilidad por archivo fuente ({filteredSources.length})
          </h3>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar archivo o dato..."
                aria-label="Buscar en matriz de fuentes"
                className="rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <select
              aria-label="Filtrar por clasificación de la información"
              value={classFilter}
              onChange={(e) =>
                setClassFilter(e.target.value as "all" | EpistemicClassification)
              }
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">Todas las clasificaciones</option>
              <option value="dato_documentado">Dato documentado</option>
              <option value="calculo_derivado">Cálculo derivado</option>
              <option value="propuesta">Propuesta</option>
              <option value="hipotesis">Hipótesis</option>
              <option value="por_confirmar">Por confirmar</option>
              <option value="discrepancia">Discrepancia</option>
            </select>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="sources-table-heading"
          className="table-wrapper"
        >
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">Archivo fuente</th>
                <th scope="col">Hoja / sección / página</th>
                <th scope="col">Indicador o dato respaldado</th>
                <th scope="col">Canvas</th>
                <th scope="col">Clasificación</th>
              </tr>
            </thead>
            <tbody>
              {filteredSources.map((src) => (
                <tr key={src.id}>
                  <th scope="row" className="font-mono text-xs break-all text-blue-900">
                    {src.fileName}
                  </th>
                  <td data-label="Hoja / sección / página" className="text-xs text-slate-700">
                    {src.location}
                  </td>
                  <td data-label="Dato respaldado" className="text-xs leading-relaxed text-slate-800">
                    <div>{src.backedData}</div>
                    {src.notes && (
                      <div className="mt-1 text-[11px] font-medium text-slate-500">
                        Nota: {src.notes}
                      </div>
                    )}
                  </td>
                  <td data-label="Canvas" className="font-mono text-xs text-slate-700">
                    {src.relatedCanvases.join(", ")}
                  </td>
                  <td data-label="Clasificación">
                    <EpistemicBadge classification={src.classification} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
