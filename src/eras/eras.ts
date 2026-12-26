import type { ComponentType } from 'react'
import type { Texts } from '../locales/pl'
import { Today } from './today/Today'
import { Year1998 } from './year1998/Year1998'

type Era = {
  id: string
  year: number
  label: (texts: Texts) => string
  Page: ComponentType
  phoneLayoutWidth?: number
}

const DESKTOP_ONLY_WIDTH = 980

export const ERAS: Era[] = [
  { id: '1998', year: 1998, label: () => '1998', Page: Year1998, phoneLayoutWidth: DESKTOP_ONLY_WIDTH },
  { id: 'today', year: new Date().getFullYear(), label: (texts) => texts.today, Page: Today },
]
