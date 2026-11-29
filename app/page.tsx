"use client";

import { useCallback, useEffect, useState } from "react";
import { CANVASES, FINANCIAL_CONTEXT_HIGHLIGHTS, PROJECT_META } from "@/data/canvases";
import { COMPARISON_ROWS, PRIORITIZATION_METHODOLOGY } from "@/data/comparison";
import {
  AI_INVENTORY,
  GOVERNANCE_POLICY_META,
  GOVERNANCE_RISKS,
  JURISDICTION_MATRIX,
} from "@/data/governance";
import { DISCREPANCIES_REGISTER, SOURCE_TRACEABILITY } from "@/data/sources";
import { CanvasDocument } from "@/data/types";
import { CanvasDetailView } from "@/components/CanvasDetailView";
import { ComparatorView } from "@/components/ComparatorView";
import { DashboardView } from "@/components/DashboardView";
import { GovernanceView } from "@/components/GovernanceView";
import { ActiveRoute, Navbar } from "@/components/Navbar";
import { SourcesView } from "@/components/SourcesView";
import { downloadJson, triggerPrintPdf } from "@/lib/export";

export default function HomePage() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>("dashboard");
  const [activeCanvasCode, setActiveCanvasCode] = useState<
    "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03"
  >("R0-CAN-01");
  const [initialBlockIndex, setInitialBlockIndex] = useState<number>(0);

  const buildHash = (
    route: ActiveRoute,
    canvasCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03",
    blockIndex = 0
  ) => {
    if (route === "canvas") {
      const canvas = CANVASES.find((item) => item.code === canvasCode) ?? CANVASES[0];
      return `#/canvas/${canvas.slug}/${blockIndex + 1}`;
    }
    return `#/${route}`;
  };

  const applyHash = useCallback(() => {
    const parts = window.location.hash
      .replace(/^#\/?/, "")
      .split("/")
      .filter(Boolean);
    const route = parts[0];

    if (route === "canvas") {
      const canvas = CANVASES.find((item) => item.slug === parts[1]);
      if (canvas) {
        const requestedBlock = Number.parseInt(parts[2] ?? "1", 10);
        const blockIndex = Number.isFinite(requestedBlock)
          ? Math.min(Math.max(requestedBlock - 1, 0), canvas.blocks.length - 1)
          : 0;
        setActiveCanvasCode(canvas.code);
        setInitialBlockIndex(blockIndex);
        setActiveRoute("canvas");
        return;
      }
    }

    if (route === "comparator" || route === "governance" || route === "sources") {
      setActiveRoute(route);
      return;
    }

    setActiveRoute("dashboard");
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#/dashboard");
    }
  }, []);

  useEffect(() => {
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [applyHash]);

  const handleNavigate = (
    route: ActiveRoute,
    canvasCode?: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03"
  ) => {
    setActiveRoute(route);
    if (canvasCode) {
      setActiveCanvasCode(canvasCode);
    }
    const nextHash = buildHash(route, canvasCode ?? activeCanvasCode, 0);
    if (typeof window !== "undefined" && window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleOpenCanvas = (
    code: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03",
    blockIndex = 0
  ) => {
    setActiveCanvasCode(code);
    setInitialBlockIndex(blockIndex);
    setActiveRoute("canvas");
    if (typeof window !== "undefined") {
      const nextHash = buildHash("canvas", code, blockIndex);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBlockChange = (blockIndex: number) => {
    setInitialBlockIndex(blockIndex);
    if (typeof window !== "undefined") {
      const nextHash = buildHash("canvas", activeCanvasCode, blockIndex);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, "", nextHash);
      }
    }
  };

  const handleExportAllJson = () => {
    downloadJson("taranis-black-ai-canvas-studio.json", {
      project: PROJECT_META,
      financialContext: FINANCIAL_CONTEXT_HIGHLIGHTS,
      canvases: CANVASES,
      comparison: {
        methodology: PRIORITIZATION_METHODOLOGY,
        initiatives: COMPARISON_ROWS,
      },
      governance: {
        policy: GOVERNANCE_POLICY_META,
        aiInventory: AI_INVENTORY,
        risks: GOVERNANCE_RISKS,
        jurisdictions: JURISDICTION_MATRIX,
      },
      sourcesAndDiscrepancies: {
        traceability: SOURCE_TRACEABILITY,
        discrepancies: DISCREPANCIES_REGISTER,
      },
    });
  };

  const handleExportSingleCanvasJson = (canvas: CanvasDocument) => {
    downloadJson(`${canvas.slug}-ai-canvas.json`, canvas);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar
        activeRoute={activeRoute}
        activeCanvasCode={activeCanvasCode}
        onNavigate={handleNavigate}
        onExportAllJson={handleExportAllJson}
        onPrint={triggerPrintPdf}
      />

      {/* Print-only Masthead */}
      <div className="print-only hidden border-b-2 border-slate-900 px-6 py-4">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase">
              TARANIS BLACK · AI CANVAS STUDIO
            </p>
            <p className="text-xs text-slate-600">
              {PROJECT_META.program} · {PROJECT_META.track}
            </p>
          </div>
          <p className="font-mono text-xs text-slate-600">
            Corte: {PROJECT_META.cutoffDate}
          </p>
        </div>
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        {activeRoute === "dashboard" && (
          <DashboardView
            onOpenCanvas={handleOpenCanvas}
            onNavigate={(route) => handleNavigate(route)}
            onPrint={triggerPrintPdf}
            onExportAllJson={handleExportAllJson}
          />
        )}

        {activeRoute === "canvas" && (
          <CanvasDetailView
            activeCode={activeCanvasCode}
            initialBlockIndex={initialBlockIndex}
            onSelectCanvas={(code) => {
              handleOpenCanvas(code, 0);
            }}
            onBlockChange={handleBlockChange}
            onExportCanvasJson={handleExportSingleCanvasJson}
            onPrintCanvas={triggerPrintPdf}
          />
        )}

        {activeRoute === "comparator" && (
          <ComparatorView onOpenCanvas={(code) => handleOpenCanvas(code, 0)} />
        )}

        {activeRoute === "governance" && <GovernanceView />}

        {activeRoute === "sources" && <SourcesView />}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-5 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <strong className="text-slate-800">Taranis Black | AI Canvas Studio</strong> —{" "}
            {PROJECT_META.stage}
          </p>
          <p>
            Fuente de verdad documental · Diseño propuesto pendiente de validación
            organizacional · Sin afirmación de cumplimiento certificado.
          </p>
        </div>
      </footer>
    </div>
  );
}
