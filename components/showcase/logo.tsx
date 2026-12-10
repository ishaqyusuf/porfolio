/**
 * The "Cursor" mark (Workshop porfolio/brand/logo, revision 3671417f): the I is
 * an amber text-cursor I-beam, the Y follows. Drawn on a 64px grid and themed
 * through the showcase tokens, so it follows the light/dark switch.
 * The static favicon/app icons in `app/` use the heavier beam from `ICON_*`.
 */

type LogoMarkProps = {
  /** Draw the rounded tile behind the letters (header, ID card). */
  tile?: boolean
  className?: string
}

const BEAM_PATH =
  "M10.5 15.5h4.25c1.6 0 2.9.8 3.5 2.1.6-1.3 1.9-2.1 3.5-2.1H26v3.5h-3.6c-1.3 0-2.15.85-2.15 2.15V43c0 1.3.85 2.15 2.15 2.15H26v3.5h-4.25c-1.6 0-2.9-.8-3.5-2.1-.6 1.3-1.9 2.1-3.5 2.1H10.5v-3.5h3.6c1.3 0 2.15-.85 2.15-2.15V21.15c0-1.3-.85-2.15-2.15-2.15H10.5z"
const Y_POINTS = "31,19 38.5,19 42,25.5 45.5,19 53,19 45.5,33 45.5,45 38.5,45 38.5,33"

export function LogoMark({ tile = true, className }: LogoMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {tile ? (
        <rect
          x="0.75"
          y="0.75"
          width="62.5"
          height="62.5"
          rx="15"
          fill="var(--field)"
          stroke="var(--line-2)"
          strokeWidth="1.5"
        />
      ) : null}
      <g fill="var(--signal)">
        <rect x="16" y="17" width="4.5" height="30" rx="0.5" />
        <path d={BEAM_PATH} />
      </g>
      <polygon points={Y_POINTS} fill="var(--text)" />
    </svg>
  )
}
