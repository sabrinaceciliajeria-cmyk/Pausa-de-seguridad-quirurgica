// Importamos el tipo de las etapas (solo el tipo, por eso "import type").
import type { StageId } from './stage'

// Lista cerrada de los cuatro bloqueos suaves del proyecto.
// "as const" fija los valores exactos para que TypeScript los trate como palabras concretas.
export const SOFT_BLOCK_KINDS = [
  'allergies', // Alergias declaradas
  'laterality', // Confirmación de lateralidad (izquierda/derecha)
  'antibiotic-prophylaxis', // Profilaxis antibiótica
  'final-count', // Conteo final de gasas y compresas
] as const

// Tipo que representa UN bloqueo: 'allergies' | 'laterality' | 'antibiotic-prophylaxis' | 'final-count'.
// Se deduce de la lista de arriba para tener una sola fuente de verdad.
export type SoftBlockKind = (typeof SOFT_BLOCK_KINDS)[number]

// Estado de un bloqueo: 'pending' = sin confirmar (impide avanzar), 'resolved' = ya confirmado.
export type SoftBlockStatus = 'pending' | 'resolved'

// Describe la forma de UN bloqueo suave.
export interface SoftBlock {
  // Cuál de los cuatro bloqueos es.
  kind: SoftBlockKind

  // Etapa en la que se activa (por ejemplo, la lateralidad se confirma en la pausa quirúrgica).
  stage: StageId

  // Nombre corto para mostrar, por ejemplo "Alergias declaradas".
  title: string

  // Qué falta, en una frase: lo que verá el usuario al ser bloqueado.
  missing: string

  // Por qué importa, en una frase: la razón de seguridad del bloqueo.
  reason: string

  // Si sigue pendiente o ya se resolvió.
  status: SoftBlockStatus
}