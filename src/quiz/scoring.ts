import { ERAS, type EraId } from '../eras/eras'

export function resultEra(answers: number[]): EraId {
  const total = answers.reduce((sum, answer) => sum + answer, 0)
  return ERAS[Math.round(total / answers.length)]!.id
}
