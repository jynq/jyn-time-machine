import { useEffect } from 'react'

export function Switcher({
  keys,
  names,
  current,
  go,
}: {
  keys: string[]
  names: Record<string, string>
  current: string
  go: (key: string) => void
}) {
  const step = (distance: number) => go(keys[(keys.indexOf(current) + distance + keys.length) % keys.length]!)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as Element).closest?.('input, textarea, [contenteditable], [data-stage], dialog')) return
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })
  return (
    <div className="switcher">
      <button type="button" aria-label="←" onClick={() => step(-1)}>
        ←
      </button>
      <span>
        {current}: {names[current]}
      </span>
      <button type="button" aria-label="→" onClick={() => step(1)}>
        →
      </button>
    </div>
  )
}
