// Puerta de entrada a todos los tipos del dominio.
// Desde otros archivos bastará con importar desde '../types', sin saber en qué archivo vive cada uno.

// Etapas. "export { }" reexporta VALORES (la lista); "export type { }" reexporta TIPOS.
export { STAGE_ORDER } from './stage'
export type { StageId } from './stage'

// Ítems del checklist.
export type { ChecklistItem } from './checklist-item'

// Bloqueos suaves.
export { SOFT_BLOCK_KINDS } from './soft-block'
export type { SoftBlockKind, SoftBlockStatus, SoftBlock } from './soft-block'

// Conteo de material.
export { MATERIAL_KINDS } from './material-count'
export type { MaterialKind, CountLine, MaterialCount } from './material-count'

// Caso quirúrgico.
export type { Side, SurgicalCase } from './surgical-case'