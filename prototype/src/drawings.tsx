import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { ProductKey } from './content'

type DrawingProps = { mono?: string; className?: string; style?: CSSProperties }
type Paint = (color: string) => string

const paints = (mono?: string): { fill: Paint; line: Paint } => ({
  fill: (color) => (mono ? '#fff' : color),
  line: (color) => mono ?? color,
})

const SHAPES: Record<ProductKey, (paint: ReturnType<typeof paints>) => ReactNode> = {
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

export function Product({ name, mono, className, style }: DrawingProps & { name: ProductKey }) {
  return (
    <svg viewBox="0 0 120 90" className={className} style={style} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      {SHAPES[name](paints(mono))}
    </svg>
  )
}

export function Ear({ className, style, mono }: DrawingProps) {
  const color = mono ?? 'currentColor'
  return (
    <svg viewBox="0 0 40 64" className={className} style={style} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 63V20" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 2c5 5 5 12 0 17-5-5-5-12 0-17Z" fill={color} />
      {[17, 28, 39].map((top) => (
        <g key={top} fill={color}>
          <path d={`M18 ${top + 14}C8 ${top + 13} 5 ${top + 6} 6 ${top}c8 1 12 6 12 14Z`} />
          <path d={`M22 ${top + 14}c10-1 13-8 12-14-8 1-12 6-12 14Z`} />
        </g>
      ))}
    </svg>
  )
}

export function BigLoaf({ className, style }: DrawingProps) {
  return (
    <svg
      viewBox="0 0 520 400"
      className={className}
      style={style}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="#c98a1b" strokeWidth="4" strokeLinecap="round" fill="#e2a62f">
        {[
          [408, 252, 18],
          [428, 274, 36],
          [98, 240, -24],
        ].map(([left, top, turn]) => (
          <g key={left} transform={`translate(${left} ${top}) rotate(${turn})`}>
            <path d="M0 90V-120" fill="none" />
            <path d="M0-168c11 13 11 31 0 44-11-13-11-31 0-44Z" stroke="none" />
            {[-122, -94, -66, -38].map((offset) => (
              <g key={offset} stroke="none">
                <path d={`M-2 ${offset + 36}c-24-3-31-20-28-36 20 3 28 16 28 36Z`} />
                <path d={`M2 ${offset + 36}c24-3 31-20 28-36-20 3-28 16-28 36Z`} />
              </g>
            ))}
          </g>
        ))}
      </g>
      <ellipse cx="262" cy="352" rx="216" ry="22" fill="#000" opacity=".16" />
      <path d="M52 250C52 128 142 66 262 66s210 62 210 184c0 74-54 104-210 104S52 324 52 250Z" fill="#7c3f1b" />
      <path
        d="M66 236C74 134 156 80 262 80c104 0 186 50 196 150-26-62-98-88-196-88-96 0-168 28-196 94Z"
        fill="#b3672f"
      />
      <path d="M92 196c26-62 92-98 170-98 40 0 78 8 108 26-34-8-70-10-108-10-74 0-132 26-170 82Z" fill="#d18a48" />
      <g fill="#f7e6c4">
        <path d="M150 128c34 22 52 78 50 140-26-36-52-88-50-140Z" />
        <path d="M236 108c36 26 52 90 44 158-28-42-52-102-44-158Z" />
        <path d="M326 112c34 26 46 86 34 146-28-38-46-94-34-146Z" />
      </g>
      <g fill="#f7e6c4" opacity=".55">
        <circle cx="122" cy="226" r="5" />
        <circle cx="140" cy="262" r="4" />
        <circle cx="404" cy="190" r="5" />
        <circle cx="420" cy="238" r="4" />
        <circle cx="216" cy="118" r="4" />
        <circle cx="308" cy="282" r="5" />
      </g>
    </svg>
  )
}

export function Pixelated({
  children,
  size,
  className,
}: {
  children: ReactNode
  size: [number, number]
  className?: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [markup] = useState(() => renderToStaticMarkup(children))
  const [width, height] = size
  useEffect(() => {
    const picture = new Image()
    picture.onload = () => {
      const context = canvas.current?.getContext('2d', { willReadFrequently: true })
      if (!context) return
      context.clearRect(0, 0, width, height)
      context.drawImage(picture, 0, 0, width, height)
      const pixels = context.getImageData(0, 0, width, height)
      for (let index = 0; index < pixels.data.length; index += 4) {
        for (let channel = 0; channel < 3; channel++) {
          pixels.data[index + channel] = Math.round(pixels.data[index + channel]! / 51) * 51
        }
        pixels.data[index + 3] = pixels.data[index + 3]! > 120 ? 255 : 0
      }
      context.putImageData(pixels, 0, 0)
    }
    const sized = markup.replace('<svg ', `<svg width="${width * 4}" height="${height * 4}" `)
    picture.src = `data:image/svg+xml,${encodeURIComponent(sized)}`
  }, [markup, width, height])
  return (
    <canvas
      ref={canvas}
      width={width}
      height={height}
      className={className}
      style={{ imageRendering: 'pixelated' }}
      aria-hidden="true"
    />
  )
}
