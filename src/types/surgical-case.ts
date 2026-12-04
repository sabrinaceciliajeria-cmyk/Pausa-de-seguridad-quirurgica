// Importamos los tipos que ya definimos. "import type" porque son solo tipos.
import type { StageId } from './stage'
import type { ChecklistItem } from './checklist-item'
import type { SoftBlock } from './soft-block'
import type { MaterialCount } from './material-count'

// Lado de la intervención: izquierdo, derecho o no aplica (por ejemplo, una cirugía en la línea media).
// Es una lista cerrada, igual que las etapas: no admite otros valores.
export type Side = 'left' | 'right' | 'not-applicable'

// Describe UNA cirugía completa. Todos los datos que contenga serán FICTICIOS.
export interface SurgicalCase {
  // Identificador del caso, por ejemplo 'DEMO-001'. Claramente inventado.
  id: string

  // Rótulo del paciente. Debe ser ficticio, por ejemplo "Paciente de demostración A".
  // Nunca un nombre real.
  patientLabel: string

  // Procedimiento previsto, por ejemplo "Procedimiento de ejemplo".
  procedure: string

  // Lado previsto de la intervención.
  plannedSide: Side

  // Alergias declaradas (ficticias). Lista vacía significa "sin alergias conocidas".
  // "string[]" significa "una lista de textos".
  declaredAllergies: string[]

  // Integrantes del equipo (nombres o roles ficticios), para mostrar en el resumen del caso.
  team: string[]

  // Etapa en la que está el checklist ahora mismo.
  currentStage: StageId

  // Todos los ítems del checklist, de las tres etapas. "ChecklistItem[]" = lista de ítems.
  items: ChecklistItem[]

  // Los bloqueos suaves del caso (hasta cuatro) con su estado.
  softBlocks: SoftBlock[]

  // Conteo de gasas y compresas (inicial y final).
  materialCount: MaterialCount
}