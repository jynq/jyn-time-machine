export function Loaf() {
  return (
    <svg viewBox="0 0 520 400" aria-hidden="true">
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
