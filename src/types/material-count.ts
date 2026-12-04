// Lista cerrada de los tipos de material que se cuentan.
// "as const" fija los valores exactos como palabras concretas.
export const MATERIAL_KINDS = [
  'gauze', // Gasas
  'compress', // Compresas
] as const

// Tipo que representa UN material: 'gauze' | 'compress'.
// Se deduce de la lista de arriba para tener una sola fuente de verdad.
export type MaterialKind = (typeof MATERIAL_KINDS)[number]

// Describe el conteo de UN tipo de material (por ejemplo, las gasas).
export interface CountLine {
  // Cantidad registrada al inicio de la cirugía.
  initial: number

  // Cantidad registrada al final. "number | null" significa "un número o ninguno todavía".
  // null = aún no se ha contado. No usamos 0 para eso, porque 0 es un conteo válido.
  final: number | null
}

// Conteo completo: una línea (inicial y final) por cada tipo de material.
// "Record<MaterialKind, CountLine>" obliga a que existan AMBAS entradas, 'gauze' y 'compress'.
export type MaterialCount = Record<MaterialKind, CountLine>