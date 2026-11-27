import { useRef, type CSSProperties } from 'react'
import { box, inset, type Rect } from '@/components/stageshow/kit'
import './case-shared.css'

/* A pixel ground for case-study demos: square cells in a solid, a light and two
   dithered (checker) tones of one colour, laid out by a map of characters.
   S solid · L light · C checker (solid on white) · c light checker · . empty */

export type GroundMap = string[]

export function PixelGround({ map, cell = 40, color, light }: { map: GroundMap; cell?: number; color: string; light: string }) {
  const id = color.replace(/[^a-z0-9]/gi, '')
  const rows = map.length
  const cols = Math.max(...map.map((r) => r.length))
  return (
    <svg className="cs-ground" width={cols * cell} height={rows * cell} viewBox={`0 0 ${cols * cell} ${rows * cell}`} aria-hidden>
      <defs>
        <pattern id={`cs-c-${id}`} width={cell / 5} height={cell / 5} patternUnits="userSpaceOnUse">
          <rect width={cell / 10} height={cell / 10} fill={color} />
          <rect x={cell / 10} y={cell / 10} width={cell / 10} height={cell / 10} fill={color} />
        </pattern>
        <pattern id={`cs-l-${id}`} width={cell / 5} height={cell / 5} patternUnits="userSpaceOnUse">
          <rect width={cell / 10} height={cell / 10} fill={light} />
          <rect x={cell / 10} y={cell / 10} width={cell / 10} height={cell / 10} fill={light} />
        </pattern>
      </defs>
      {map.map((row, y) =>
        [...row].map((ch, x) => {
          const fill = ch === 'S' ? color : ch === 'L' ? light : ch === 'C' ? `url(#cs-c-${id})` : ch === 'c' ? `url(#cs-l-${id})` : null
          return fill ? <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={fill} /> : null
        }),
      )}
    </svg>
  )
}

/** A selection ring round a measured target, with its numbered marker on the top-right corner. */
export function Mark({ n, at, show, pad = 4, radius }: { n: number; at: Rect; show: boolean; pad?: number; radius?: number }) {
  // while it fades out it stays where it was shown, even if its target moves away
  const held = useRef(at)
  if (show) held.current = at
  const r = inset(held.current, pad)
  return (
    <>
      <div className="cs-ring" data-show={show} style={{ ...box(r), ...(radius ? { borderRadius: radius } : null) }} />
      <div className="cs-marker" data-show={show} style={{ left: r.x + r.width, top: r.y }}>
        {n}
      </div>
    </>
  )
}

/** A design note: a small white card with one sentence, beside its marker. */
export function Note({ show, style, children }: { show: boolean; style: CSSProperties; children: string }) {
  const held = useRef(style)
  if (show) held.current = style
  return (
    <div className="cs-note" data-show={show} style={held.current}>
      {children}
    </div>
  )
}
