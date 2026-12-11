// Importamos el tipo del ítem desde la puerta de entrada de los tipos.
import type { ChecklistItem } from '../types'

// Ítems de la etapa PAUSA QUIRÚRGICA (datos ficticios de demostración).
export const pauseItems: ChecklistItem[] = [
  {
    id: 'pause-team-intro',
    stage: 'pause', // Pertenece a la etapa Pausa quirúrgica
    label: 'Equipo presentado por nombre y rol',
    critical: false, // Importante, pero NO crítico: no tendrá bloqueo
    checked: false,
  },
  {
    id: 'pause-patient-procedure',
    stage: 'pause',
    label: 'Paciente y procedimiento confirmados en voz alta',
    critical: true, // Crítico, pero sin bloqueo suave
    checked: false,
  },
  {
    id: 'pause-side',
    stage: 'pause',
    label: 'Lado a intervenir confirmado por todo el equipo',
    critical: true,
    softBlock: 'laterality', // Activa el bloqueo suave de lateralidad
    checked: false,
  },
  {
    id: 'pause-antibiotic',
    stage: 'pause',
    label: 'Profilaxis antibiótica confirmada',
    critical: true,
    softBlock: 'antibiotic-prophylaxis', // Activa el bloqueo de profilaxis (lleva guion)
    checked: false,
  },
  {
    id: 'pause-images',
    stage: 'pause',
    label: 'Imágenes diagnósticas disponibles',
    critical: false, // No crítico: no bloquea el avance
    checked: false,
  },
]