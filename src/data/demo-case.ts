// Importamos SOLO tipos desde la puerta de entrada de los tipos.
// SurgicalCase = la forma de un caso completo. SoftBlock = la forma de un bloqueo suave.
import type { SoftBlock, SurgicalCase } from '../types'

// Importamos las tres listas de ítems que escribimos en los pasos anteriores.
// Estos SÍ son valores (datos), por eso el import no lleva "type".
import { entryItems } from './entry-items'
import { exitItems } from './exit-items'
import { pauseItems } from './pause-items'

// Los cuatro bloqueos suaves, con los textos que verá el usuario en el diálogo (Fase 3).
// "missing" dice QUÉ falta; "reason" explica POR QUÉ importa.
// Todos empiezan en 'pending' (pendiente): impiden avanzar hasta que se confirmen.
const softBlocks: SoftBlock[] = [
  {
    kind: 'allergies',
    stage: 'entry',
    title: 'Alergias declaradas',
    missing: 'Faltan por confirmar las alergias del paciente.',
    reason: 'Una alergia no verificada puede provocar una reacción grave y evitable.',
    status: 'pending',
  },
  {
    kind: 'laterality',
    stage: 'pause',
    title: 'Confirmación de lateralidad',
    missing: 'Falta confirmar el lado a intervenir.',
    reason: 'Un lado equivocado es un error evitable con graves consecuencias.',
    status: 'pending',
  },
  {
    kind: 'antibiotic-prophylaxis',
    stage: 'pause',
    title: 'Profilaxis antibiótica',
    missing: 'Falta confirmar la profilaxis antibiótica.',
    reason: 'Administrarla a tiempo reduce el riesgo de infección del sitio quirúrgico.',
    status: 'pending',
  },
  {
    kind: 'final-count',
    stage: 'exit',
    title: 'Conteo final de material',
    missing: 'Falta cerrar el conteo de gasas y compresas.',
    reason: 'Un conteo incompleto puede indicar material olvidado en el paciente.',
    status: 'pending',
  },
]

// El caso quirúrgico de demostración. TODOS los datos son FICTICIOS.
// ": SurgicalCase" obliga a que tenga exactamente los campos del tipo que definimos.
export const demoCase: SurgicalCase = {
  id: 'DEMO-001', // Identificador claramente inventado
  patientLabel: 'Paciente de demostración A', // Rótulo ficticio, nunca un nombre real
  procedure: 'Procedimiento de ejemplo', // Procedimiento genérico
  plannedSide: 'right', // Lado previsto: 'left', 'right' o 'not-applicable'
  declaredAllergies: ['Látex (dato ficticio)'], // Lista de alergias inventadas; [] significaría "sin alergias"
  team: [
    'Cirujano/a (ficticio)',
    'Anestesista (ficticio)',
    'Enfermero/a de circulación (ficticio)',
    'Instrumentista (ficticio)',
  ], // Roles, no nombres de personas
  currentStage: 'entry', // El checklist empieza en la etapa Entrada

  // "..." une las tres listas de ítems en una sola lista, en el orden de las etapas.
  items: [...entryItems, ...pauseItems, ...exitItems],

  softBlocks, // Atajo de escritura: equivale a "softBlocks: softBlocks"

  // Conteo de material. 'final: null' significa "aún no contado" (no es lo mismo que 0).
  materialCount: {
    gauze: { initial: 10, final: null }, // Gasas: 10 al inicio, final pendiente
    compress: { initial: 5, final: null }, // Compresas: 5 al inicio, final pendiente
  },
}