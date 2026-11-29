# Taranis Black | AI Canvas Studio

Aplicación web para presentar, comparar y auditar los tres AI Canvas del **Challenge ONE AI for Business G11 — Ruta 4: Finanzas y Operaciones**.

- **R0-CAN-01** — Conciliación financiera asistida y control de excepciones.
- **R0-CAN-02** — Riesgo de morosidad B2B y priorización de cobranza.
- **R0-CAN-03** — Aprobación de crédito y liberación controlada de pedidos B2B.

Cada Canvas conserva los siete bloques del framework StartSe: Problema, Indicadores de éxito, Cómo resolver sin IA, Cómo resolver con IA, ¿Para quién?, Datos y Herramientas.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript.
- Tailwind CSS 4.
- Lucide React para iconografía.
- Exportación JSON nativa y exportación PDF mediante la vista de impresión del navegador.

## Ejecución local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

Comandos de verificación:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Navegación

La aplicación es una SPA con rutas hash compartibles:

- `#/dashboard`
- `#/canvas/r0-can-01/1` … `#/canvas/r0-can-03/7`
- `#/comparator`
- `#/governance`
- `#/sources`

El bloque final de la ruta de Canvas indica el bloque StartSe activo (1–7). Los botones Atrás/Adelante del navegador funcionan con estas rutas.

## Estructura

```text
app/            Layout, página principal y estilos globales
components/     Dashboard, Canvas, comparador, gobernanza y fuentes
data/           Canvas, comparación, gobernanza, fuentes y tipos
lib/            Utilidades de exportación JSON/PDF
```

## Fidelidad documental

La aplicación separa visualmente:

- **Dato documentado**: cifra o hecho explícito en el Mock Kit, SIPOC o archivos fuente.
- **Cálculo derivado**: relación matemática directa sobre datos fuente.
- **Hipótesis**: supuesto pendiente de comprobación.
- **Propuesta**: diseño, control o meta pendiente de aprobación.
- **Por confirmar**: información no disponible en el kit.
- **Discrepancia / regla**: inconsistencia o límite que no debe mezclarse.

Los impactos anuales del Mock Kit no se presentan como ahorros garantizados y no deben sumarse entre iniciativas. Las cifras de provisión y los impactos estimados de morosidad tampoco son aditivos. La aplicación no afirma validación organizacional, aprobación corporativa, cumplimiento legal certificado, piloto ni despliegue.

## Exportación

- **JSON**: descarga el paquete completo o el Canvas individual desde la barra superior y la vista de Canvas.
- **PDF**: abre el diálogo de impresión del navegador. La vista de impresión incluye siempre los siete bloques completos del Canvas, con independencia de los filtros activos. Seleccionar “Guardar como PDF”.

## Preparación para Vercel

El proyecto es un Next.js estático (página `/` prerenderizada) y no requiere variables de entorno. Importar el repositorio en Vercel y mantener los comandos por defecto:

- Build command: `npm run build`
- Output: `.next`
- Node.js: 20.9 o superior.

No se incluyen los archivos originales del Mock Kit (PDF, DOCX, XLSX) en el bundle público. El `.gitignore` excluye esos formatos y el código solo referencia nombres de archivo con fines de trazabilidad.

## Privacidad y publicación

No realizar despliegues públicos, publicar repositorios ni compartir información del proyecto sin autorización expresa.
