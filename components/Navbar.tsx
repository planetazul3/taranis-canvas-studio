"use client";

import { useState } from "react";
import {
  FileJson,
  FileText,
  GitCompareArrows,
  LayoutDashboard,
  Menu,
  Printer,
  ShieldCheck,
  X,
} from "lucide-react";

export type ActiveRoute =
  | "dashboard"
  | "canvas"
  | "comparator"
  | "governance"
  | "sources";

interface NavbarProps {
  activeRoute: ActiveRoute;
  activeCanvasCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
  onNavigate: (route: ActiveRoute, canvasCode?: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03") => void;
  onExportAllJson: () => void;
  onPrint: () => void;
}

const NAV_ITEMS: {
  id: ActiveRoute;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "canvas", label: "AI Canvas (3)", icon: FileText },
  { id: "comparator", label: "Comparador", icon: GitCompareArrows },
  { id: "governance", label: "Gobernanza", icon: ShieldCheck },
  { id: "sources", label: "Fuentes y trazabilidad", icon: FileJson },
];

export function Navbar({
  activeRoute,
  activeCanvasCode,
  onNavigate,
  onExportAllJson,
  onPrint,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: ActiveRoute) => {
    onNavigate(route, route === "canvas" ? activeCanvasCode : undefined);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-[#071326] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect("dashboard")}
          className="flex items-center gap-3 text-left transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 font-mono text-sm font-bold text-white shadow-inner">
            TB
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-wider text-white uppercase">
                Taranis Black
              </span>
              <span className="hidden rounded border border-blue-400/30 bg-blue-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-blue-200 sm:inline-block">
                RUTA 4
              </span>
            </div>
            <p className="text-xs font-medium text-slate-300">AI Canvas Studio</p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleSelect(item.id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600/20 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-blue-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Actions + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExportAllJson}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/60 hover:bg-slate-800 sm:inline-flex"
            title="Descargar paquete completo en JSON"
          >
            <FileJson className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>JSON</span>
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500 sm:inline-flex"
            title="Imprimir o exportar vista actual a PDF"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF / Imprimir</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-slate-800 bg-[#0A1931] px-4 py-3 lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? "border-l-4 border-blue-400 bg-blue-600/20 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={() => {
                onExportAllJson();
                setMobileOpen(false);
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <FileJson className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>Exportar JSON</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrint();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exportar PDF</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
