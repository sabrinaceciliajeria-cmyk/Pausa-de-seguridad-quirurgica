// Importamos el tipo de las etapas (solo el tipo, por eso "import type").
import type { StageId } from './stage'

// Importamos el tipo de los bloqueos suaves, para poder vincular un ítem con su bloqueo.
import type { SoftBlockKind } from './soft-block'

// Describe la forma de UN ítem del checklist (una casilla).
export interface ChecklistItem {
  // Identificador único, por ejemplo 'entry-allergies'.
  id: string

  // Etapa a la que pertenece. Solo admite 'entry', 'pause' o 'exit'.
  stage: StageId

  // Texto que se muestra al usuario, por ejemplo "Alergias revisadas".
  label: string

  // true si es un punto importante del proceso.
  // OJO: crítico no es lo mismo que "tiene bloqueo". Un ítem puede ser crítico sin bloquear.
  critical: boolean

  // Bloqueo suave que se activa con este ítem. Es OPCIONAL (el "?" significa "puede no existir"):
  // solo los ítems que disparan un bloqueo lo llevan.
  softBlock?: SoftBlockKind

  // true si el equipo ya lo confirmó; false si sigue pendiente.
  checked: boolean
}