// Importamos el tipo del ítem desde la puerta de entrada de los tipos.
import type { ChecklistItem } from '../types'

// Ítems de la etapa SALIDA (datos ficticios de demostración).
export const exitItems: ChecklistItem[] = [
  {
    id: 'exit-procedure-recorded',
    stage: 'exit', // Pertenece a la etapa Salida
    label: 'Procedimiento realizado registrado',
    critical: false, // Importante, pero no crítico: no tendrá bloqueo
    checked: false,
  },
  {
    id: 'exit-instrument-count',
    stage: 'exit',
    label: 'Recuento de instrumental completo',
    critical: true, // Crítico, pero sin bloqueo suave propio
    checked: false,
  },
  {
    id: 'exit-final-count',
    stage: 'exit',
    label: 'Conteo final de gasas y compresas cerrado',
    critical: true,
    softBlock: 'final-count', // Activa el bloqueo suave del conteo final (lleva guion)
    checked: false,
  },
  {
    id: 'exit-samples-labeled',
    stage: 'exit',
    label: 'Muestras rotuladas correctamente',
    critical: true,
    checked: false,
  },
  {
    id: 'exit-recovery-plan',
    stage: 'exit',
    label: 'Indicaciones de recuperación definidas',
    critical: false, // No crítico: no bloquea el avance
    checked: false,
  },
]