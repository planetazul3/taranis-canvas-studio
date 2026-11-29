"use client";

import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lightbulb,
} from "lucide-react";
import { EpistemicClassification } from "@/data/types";

export const EPISTEMIC_META: Record<
  EpistemicClassification,
  {
    label: string;
    shortLabel: string;
    badgeClass: string;
    iconName: EpistemicClassification;
    description: string;
  }
> = {
  dato_documentado: {
    label: "Dato documentado",
    shortLabel: "Dato",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    iconName: "dato_documentado",
    description: "Cifra o hecho explícito en el Mock Kit, SIPOC o archivos fuente.",
  },
  calculo_derivado: {
    label: "Cálculo derivado",
    shortLabel: "Derivado",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    iconName: "calculo_derivado",
    description: "Diferencia o relación matemática calculada directamente sobre datos fuente.",
  },
  hipotesis: {
    label: "Hipótesis",
    shortLabel: "Hipótesis",
    badgeClass: "bg-violet-50 text-violet-800 border-violet-200",
    iconName: "hipotesis",
    description: "Supuesto sujeto a comprobación empírica durante diagnóstico o piloto.",
  },
  propuesta: {
    label: "Propuesta",
    shortLabel: "Propuesta",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
    iconName: "propuesta",
    description: "Diseño, flujo, control o meta propuesta pendiente de aprobación.",
  },
  por_confirmar: {
    label: "Por confirmar",
    shortLabel: "Por confirmar",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-300",
    iconName: "por_confirmar",
    description: "Información no disponible en el kit; requiere validación con Taranis Black.",
  },
  discrepancia: {
    label: "Discrepancia / Regla",
    shortLabel: "Discrepancia",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    iconName: "discrepancia",
    description: "Inconsistencia o límite de separación documental que no debe mezclarse.",
  },
};

function BadgeIcon({ type }: { type: EpistemicClassification }) {
  const props = { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": true as const };
  switch (type) {
    case "dato_documentado":
      return <CheckCircle2 {...props} />;
    case "calculo_derivado":
      return <Calculator {...props} />;
    case "hipotesis":
      return <FlaskConical {...props} />;
    case "propuesta":
      return <Lightbulb {...props} />;
    case "por_confirmar":
      return <Clock {...props} />;
    case "discrepancia":
      return <AlertTriangle {...props} />;
  }
}

export function EpistemicBadge({
  classification,
  compact = false,
}: {
  classification: EpistemicClassification;
  compact?: boolean;
}) {
  const meta = EPISTEMIC_META[classification];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight ${meta.badgeClass}`}
    >
      <BadgeIcon type={classification} />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}
