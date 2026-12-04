// Lista de las etapas del checklist, EN ORDEN.
// "as const" le dice a TypeScript que esta lista no cambia y que sus valores
// son exactamente estas palabras (no "cualquier texto").
// "entry" = Entrada, "pause" = Pausa quirúrgica, "exit" = Salida.
export const STAGE_ORDER = ['entry', 'pause', 'exit'] as const

// Tipo que representa el identificador de UNA etapa.
// Se deduce de la lista de arriba: (typeof STAGE_ORDER) es el tipo de la lista y
// [number] toma "cualquier elemento" de ella. Resultado: 'entry' | 'pause' | 'exit'.
// Así hay una sola fuente de verdad: si añades una etapa a la lista, el tipo se actualiza solo.
export type StageId = (typeof STAGE_ORDER)[number]