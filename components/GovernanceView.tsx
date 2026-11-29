"use client";

import { useState } from "react";
import {
  AlertOctagon,
  ClipboardCheck,
  ExternalLink,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  AI_INVENTORY,
  DATA_CLASSIFICATION_RULES,
  GOVERNANCE_PENDING_VALIDATIONS,
  GOVERNANCE_POLICY_META,
  GOVERNANCE_RISKS,
  JURISDICTION_MATRIX,
  MANDATORY_AUTONOMY_LIMITS,
  POLICY_PRINCIPLES,
} from "@/data/governance";
import { EpistemicBadge } from "./EpistemicBadge";

export function GovernanceView() {
  const [scopeFilter, setScopeFilter] = useState<string>("Todos");
  const [riskQuery, setRiskQuery] = useState("");

  const scopes = ["Todos", "Crédito B2B", "Conciliación", "Morosidad"];

  const filteredRisks = GOVERNANCE_RISKS.filter((r) => {
    const scopeOk = scopeFilter === "Todos" || r.scope === scopeFilter || r.scope === "Todos";
    const q = riskQuery.trim().toLowerCase();
    const textOk =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.risk.toLowerCase().includes(q) ||
      r.preventiveControl.toLowerCase().includes(q) ||
      r.proposedOwner.toLowerCase().includes(q);
    return scopeOk && textOk;
  });

  return (
    <div className="space-y-8">
      {/* Governance Header */}
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#061021] to-[#11274A] p-6 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-blue-400" aria-hidden="true" />
            <h2 className="text-xl font-bold sm:text-2xl">
              {GOVERNANCE_POLICY_META.title}
            </h2>
          </div>
          <span className="rounded-full border border-amber-400/50 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-100">
            {GOVERNANCE_POLICY_META.version}
          </span>
        </div>
        <p className="mt-2 text-xs font-medium text-blue-200">
          {GOVERNANCE_POLICY_META.stage} · Corte: {GOVERNANCE_POLICY_META.date} · Propietario
          propuesto: {GOVERNANCE_POLICY_META.proposedOwner}
        </p>

        <div className="mt-4 rounded-xl border border-rose-400/40 bg-rose-950/50 p-4 text-xs leading-relaxed text-rose-100">
          <strong>Límite de certificación y alcance:</strong>{" "}
          {GOVERNANCE_POLICY_META.disclaimer}
        </div>
      </section>

      {/* Mandatory Human Supervision & Autonomy Prohibitions */}
      <section aria-labelledby="autonomy-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertOctagon className="h-5 w-5 text-rose-700" aria-hidden="true" />
            <h3 id="autonomy-heading" className="text-base font-bold text-slate-900 sm:text-lg">
              Supervisión humana obligatoria y límites de autonomía de la IA
            </h3>
          </div>
          <EpistemicBadge classification="propuesta" />
        </div>

        <div className="table-wrapper">
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">Ámbito</th>
                <th scope="col">Prohibición absoluta (Human-in-the-Loop obligatorio)</th>
                <th scope="col">Rol permitido de la IA (apoyo acotado)</th>
              </tr>
            </thead>
            <tbody>
              {MANDATORY_AUTONOMY_LIMITS.map((row) => (
                <tr key={row.scope}>
                  <th scope="row" className="font-mono text-xs text-blue-800">
                    {row.scope}
                  </th>
                  <td data-label="Prohibición absoluta" className="text-xs font-medium text-rose-900">
                    {row.prohibition}
                  </td>
                  <td data-label="Rol permitido" className="text-xs text-slate-700">
                    {row.permittedRole}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8 Policy Principles & Data Classification */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
          <h3 className="text-base font-bold text-slate-900">
            Principios rectores de IA responsable (Política v1.0 borrador)
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {POLICY_PRINCIPLES.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <p className="text-xs font-bold text-slate-900">{p.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">
            Clasificación de información
          </h3>
          <div className="mt-4 space-y-3">
            {DATA_CLASSIFICATION_RULES.map((dc) => (
              <div
                key={dc.level}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs"
              >
                <p className="font-bold text-blue-900">{dc.level}</p>
                <p className="mt-1 text-slate-600">
                  <strong>Ejemplos:</strong> {dc.examples}
                </p>
                <p className="mt-1 text-slate-800">
                  <strong>Regla:</strong> {dc.aiRule}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Jurisdictions & Legal Frameworks */}
      <section aria-labelledby="jurisdictions-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3
              id="jurisdictions-heading"
              className="text-base font-bold text-slate-900 sm:text-lg"
            >
              Privacidad y jurisdicciones aplicables (análisis al 28/11/2026)
            </h3>
          </div>
          <EpistemicBadge classification="dato_documentado" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {JURISDICTION_MATRIX.map((jur) => (
            <article
              key={jur.id}
              className="print-avoid-break rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-wide text-blue-700 uppercase">
                    {jur.jurisdiction}
                  </span>
                  <h4 className="mt-0.5 text-base font-bold text-slate-900">
                    {jur.framework}
                  </h4>
                </div>
                {jur.officialUrl && (
                  <a
                    href={jur.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-50"
                  >
                    <span>Fuente oficial</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-700">
                <strong>Ámbito de activación:</strong> {jur.applicabilityScope}
              </p>
              <p className="mt-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800">
                {jur.statusNote}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {jur.keyObligations.map((ob, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{ob}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* AI Inventory (AI-01..AI-03) */}
      <section aria-labelledby="inventory-heading" className="space-y-3">
        <h3 id="inventory-heading" className="text-base font-bold text-slate-900 sm:text-lg">
          Inventario inicial de casos/sistemas de IA (prudencial: Alto riesgo interno)
        </h3>
        <div className="table-wrapper">
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Sistema / Canvas</th>
                <th scope="col">Dueño propuesto</th>
                <th scope="col">Nivel propuesto</th>
                <th scope="col">Revisión humana</th>
                <th scope="col">Estado aprobación</th>
              </tr>
            </thead>
            <tbody>
              {AI_INVENTORY.map((item) => (
                <tr key={item.id}>
                  <th scope="row" className="font-mono text-xs text-blue-800">
                    {item.id}
                  </th>
                  <td data-label="Sistema / Canvas" className="text-xs">
                    <div className="font-bold text-slate-900">{item.systemName}</div>
                    <div className="text-slate-500">{item.purpose}</div>
                    <div className="text-slate-500">
                      {item.canvasCode} · Proveedor: {item.providerModel}
                    </div>
                  </td>
                  <td data-label="Dueño propuesto" className="text-xs text-slate-700">
                    {item.businessOwner}
                  </td>
                  <td data-label="Nivel propuesto" className="text-xs font-semibold text-rose-800">
                    {item.proposedRiskLevel}
                  </td>
                  <td data-label="Revisión humana" className="text-xs text-slate-700">
                    {item.humanReview}
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      Apoyo: {item.supportedDecision}
                    </div>
                  </td>
                  <td data-label="Estado aprobación">
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                      {item.approvalStatus}
                    </span>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Revisión: {item.reviewDate}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Risk Register (GOV-01..GOV-10) */}
      <section aria-labelledby="risk-register-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-700" aria-hidden="true" />
            <h3
              id="risk-register-heading"
              className="text-base font-bold text-slate-900 sm:text-lg"
            >
              Registro de riesgos y controles (GOV-01 a GOV-10)
            </h3>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={riskQuery}
                onChange={(e) => setRiskQuery(e.target.value)}
                placeholder="Buscar riesgo..."
                aria-label="Buscar en registro de riesgos"
                className="rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {scopes.map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setScopeFilter(sc)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    scopeFilter === sc
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="responsive-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Ámbito</th>
                <th scope="col">Riesgo y causa</th>
                <th scope="col">Nivel inh. (P×I)</th>
                <th scope="col">Control preventivo</th>
                <th scope="col">Control detectivo / respuesta</th>
                <th scope="col">Dueño / Residual</th>
              </tr>
            </thead>
            <tbody>
              {filteredRisks.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="font-mono text-xs text-blue-800">
                    {r.id}
                    <div className="mt-1 font-sans text-[10px] font-semibold text-slate-500">
                      {r.status}
                    </div>
                  </th>
                  <td data-label="Ámbito" className="text-xs font-semibold text-slate-700">
                    {r.scope}
                  </td>
                  <td data-label="Riesgo y causa" className="text-xs">
                    <div className="font-bold text-slate-900">{r.risk}</div>
                    <div className="mt-0.5 text-slate-600">Causa: {r.cause}</div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Impacto potencial: {r.potentialImpact}
                    </div>
                  </td>
                  <td data-label="Nivel inherente" className="font-mono text-xs">
                    <span
                      className={`inline-block rounded px-2 py-0.5 font-bold ${
                        r.inherentLevel >= 16
                          ? "bg-rose-100 text-rose-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {r.inherentLevel} ({r.likelihood}×{r.impact})
                    </span>
                  </td>
                  <td data-label="Control preventivo" className="text-xs text-slate-700">
                    {r.preventiveControl}
                  </td>
                  <td data-label="Control detectivo" className="text-xs text-slate-700">
                    {r.detectiveControl}
                    <div className="mt-1 text-[11px] text-slate-500">
                      Evidencia: {r.requiredEvidence}
                    </div>
                  </td>
                  <td data-label="Dueño / Residual" className="text-xs text-slate-700">
                    <div className="font-semibold">{r.proposedOwner}</div>
                    <div className="text-amber-800">Residual: {r.residualRisk}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pending Governance Validations */}
      <section className="print-avoid-break rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-amber-700" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900">
            Validaciones organizacionales y legales pendientes
          </h3>
        </div>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-800">
          {GOVERNANCE_PENDING_VALIDATIONS.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
