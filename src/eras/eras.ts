import type { ComponentType } from 'react'
import type { Texts } from '../locales/pl'
import { Today } from './today/Today'
import { Year1998 } from './year1998/Year1998'
import { Year2008 } from './year2008/Year2008'
import { Year2013 } from './year2013/Year2013'

export type EraId = '1998' | '2008' | '2013' | 'today'

type Era = {
  id: EraId
  year: number
  label: (texts: Texts) => string
  Page: ComponentType
  phoneLayoutWidth?: number
}

const DESKTOP_ONLY_WIDTH = 980

export const ERAS: Era[] = [
  { id: '1998', year: 1998, label: () => '1998', Page: Year1998, phoneLayoutWidth: DESKTOP_ONLY_WIDTH },
  { id: '2008', year: 2008, label: () => '2008', Page: Year2008, phoneLayoutWidth: DESKTOP_ONLY_WIDTH },
  { id: '2013', year: 2013, label: () => '2013', Page: Year2013 },
  { id: 'today', year: new Date().getFullYear(), label: (texts) => texts.today, Page: Today },
]
