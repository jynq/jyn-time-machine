import { useEffect, useRef, type ReactNode } from 'react'

const COLOR_STEP = 51
const MIN_ALPHA = 120
const OVERSAMPLING = 4

function reduceColors({ data }: ImageData) {
  for (let index = 0; index < data.length; index += 4) {
    for (let channel = index; channel < index + 3; channel++) {
      data[channel] = Math.round(data[channel]! / COLOR_STEP) * COLOR_STEP
    }
    data[index + 3] = data[index + 3]! > MIN_ALPHA ? 255 : 0
  }
}

export function Pixelated({ children, width, height }: { children: ReactNode; width: number; height: number }) {
  const source = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const drawing = source.current!.querySelector('svg')!.cloneNode(true) as SVGSVGElement
    drawing.setAttribute('width', String(width * OVERSAMPLING))
    drawing.setAttribute('height', String(height * OVERSAMPLING))
    const picture = new Image()
    picture.onload = () => {
      const context = canvas.current?.getContext('2d')
      if (!context) return
      context.clearRect(0, 0, width, height)
      context.drawImage(picture, 0, 0, width, height)
      const pixels = context.getImageData(0, 0, width, height)
      reduceColors(pixels)
      context.putImageData(pixels, 0, 0)
    }
    picture.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(drawing))}`
    return () => {
      picture.onload = null
    }
  }, [width, height])

  return (
    <>
      <span ref={source} hidden>
        {children}
      </span>
      <canvas ref={canvas} width={width} height={height} style={{ imageRendering: 'pixelated' }} aria-hidden="true" />
    </>
  )
}
