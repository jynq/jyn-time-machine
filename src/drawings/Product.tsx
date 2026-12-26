import type { ReactNode } from 'react'
import type { ProductId } from '../bakery/bakery'

type Paint = (color: string) => string

const paints = (mono?: string): { fill: Paint; line: Paint } => ({
  fill: (color) => (mono ? '#fff' : color),
  line: (color) => mono ?? color,
})

const SHAPES: Record<ProductId, (paint: ReturnType<typeof paints>) => ReactNode> = {
  rye: ({ fill, line }) => (
    <>
      <path d="M8 58C8 30 30 16 60 16s52 14 52 42c0 14-10 20-52 20S8 72 8 58Z" fill={fill('#8a4a22')} />
      <path d="M13 54C15 31 34 21 60 21c25 0 43 9 47 30-9-15-25-20-47-20s-38 7-47 23Z" fill={fill('#b06a35')} />
      <path d="M34 31l10 24M54 27l8 28M75 28l6 26" stroke={line('#f6e3bf')} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  butter: ({ fill, line }) => (
    <>
      <ellipse cx="60" cy="52" rx="42" ry="29" fill={fill('#d98a2b')} />
      <path d="M20 48c4-17 20-25 40-25s36 8 40 25c-10-11-24-15-40-15s-30 4-40 15Z" fill={fill('#f2b655')} />
      <path d="M28 54c18 9 46 9 64 0" stroke={line('#a85f14')} strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  ),
  cheese: ({ fill, line }) => (
    <>
      <circle cx="60" cy="47" r="35" fill={fill('#cf7f2c')} />
      <circle cx="60" cy="45" r="31" fill={fill('#eeb055')} />
      <path d="M60 24c14 0 23 9 23 21S73 66 60 66 37 57 37 45s9-21 23-21Z" fill={line('#fff3cf')} />
      <path
        d="M46 40c7-5 13 4 20 0M50 53c7-4 12 3 19-1"
        stroke={fill('#e3c173')}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  poppy: ({ fill, line }) => (
    <>
      <path
        d="M10 70C12 34 34 16 60 16s48 18 50 54c-8 6-18 4-22-4-4-12-14-18-28-18s-24 6-28 18c-4 8-14 10-22 4Z"
        fill={fill('#c9772a')}
      />
      <path d="M16 62c4-26 22-40 44-40s40 14 44 40c-8-18-24-28-44-28S24 44 16 62Z" fill={fill('#eaa648')} />
      <path d="M34 28l8 24M60 17v31M86 28l-8 24" stroke={line('#9a5216')} strokeWidth="4" strokeLinecap="round" />
      <g fill={line('#2f2a3a')}>
        <circle cx="47" cy="30" r="2.4" />
        <circle cx="52" cy="38" r="2.4" />
        <circle cx="70" cy="29" r="2.4" />
        <circle cx="68" cy="39" r="2.4" />
        <circle cx="28" cy="45" r="2.4" />
        <circle cx="92" cy="45" r="2.4" />
      </g>
    </>
  ),
  challah: ({ fill, line }) => (
    <>
      <path d="M6 54c0-12 12-22 54-22s54 10 54 22-14 20-54 20S6 66 6 54Z" fill={fill('#b9691f')} />
      {[20, 40, 60, 80, 100].map((center, index) => (
        <ellipse
          key={center}
          cx={center}
          cy={index % 2 ? 44 : 50}
          rx="17"
          ry="12"
          transform={`rotate(${index % 2 ? 32 : -32} ${center} 47)`}
          fill={fill(index % 2 ? '#f0b04f' : '#dd9234')}
          stroke={line('#a55c17')}
          strokeWidth="2.5"
        />
      ))}
    </>
  ),
  cheesecake: ({ fill, line }) => (
    <>
      <path d="M10 44 82 16l28 18v36L10 74Z" fill={fill('#f7dc93')} />
      <path d="M10 44 82 16l28 18-100 10Z" fill={fill('#c9772a')} />
      <path d="M10 66v9l100-5v-9Z" fill={line('#9a5a24')} />
      <path d="M40 55h.1M62 52h.1M84 50h.1" stroke={line('#d99a4a')} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
}

export function Product({ id, mono }: { id: ProductId; mono?: string }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      {SHAPES[id](paints(mono))}
    </svg>
  )
}
