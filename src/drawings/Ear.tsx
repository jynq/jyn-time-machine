export function Ear() {
  return (
    <svg viewBox="0 0 40 64" aria-hidden="true">
      <path d="M20 63V20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 2c5 5 5 12 0 17-5-5-5-12 0-17Z" fill="currentColor" />
      {[17, 28, 39].map((top) => (
        <g key={top} fill="currentColor">
          <path d={`M18 ${top + 14}C8 ${top + 13} 5 ${top + 6} 6 ${top}c8 1 12 6 12 14Z`} />
          <path d={`M22 ${top + 14}c10-1 13-8 12-14-8 1-12 6-12 14Z`} />
        </g>
      ))}
    </svg>
  )
}
