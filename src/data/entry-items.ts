// Importamos el tipo del ítem desde la puerta de entrada de los tipos.
// "import type" porque solo necesitamos el tipo, no un valor.
import type { ChecklistItem } from '../types'

// Ítems de la etapa ENTRADA (datos ficticios de demostración).
// ": ChecklistItem[]" le dice a TypeScript "esto es una LISTA de ítems":
// si te equivocas en un campo o en una etapa, el editor lo marca en rojo.
export const entryItems: ChecklistItem[] = [
  {
    id: 'entry-identity', // Identificador único del ítem
    stage: 'entry', // Pertenece a la etapa Entrada
    label: 'Identidad del paciente confirmada', // Texto que verá el usuario
    critical: true, // Punto importante del proceso
    checked: false, // Aún sin confirmar
  },
  {
    id: 'entry-procedure',
    stage: 'entry',
    label: 'Procedimiento previsto confirmado',
    critical: true,
    checked: false,
  },
  {
    id: 'entry-consent',
    stage: 'entry',
    label: 'Consentimiento informado firmado',
    critical: true,
    checked: false,
  },
  {
    id: 'entry-site-marked',
    stage: 'entry',
    label: 'Sitio quirúrgico marcado',
    critical: true,
    checked: false,
  },
  {
    id: 'entry-allergies',
    stage: 'entry',
    label: 'Alergias del paciente revisadas',
    critical: true,
    softBlock: 'allergies', // Este ítem activa el bloqueo suave de alergias
    checked: false,
  },
]