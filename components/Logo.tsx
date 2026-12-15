type Props = { size?: number; tone?: 'navy' | 'white'; title?: string }

// Twin L mark: two interlocking Ls with a saffron centre square (laks.london brand)
export function LogoMark({ size = 28, tone = 'navy', title }: Props) {
  const fg = tone === 'white' ? '#FFFFFF' : '#1E3A8A'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect x="0" y="0" width="12" height="56" fill={fg} />
      <rect x="0" y="44" width="40" height="12" fill={fg} />
      <rect x="44" y="0" width="12" height="56" fill={fg} />
      <rect x="16" y="0" width="40" height="12" fill={fg} />
      <rect x="22" y="22" width="12" height="12" fill="#D9820B" />
    </svg>
  )
}

export default function Logo({ size = 28, tone = 'navy' }: Props) {
  return (
    <span className="brand-lockup">
      <LogoMark size={size} tone={tone} />
      <span className="brand-word">
        laks<span className="brand-dot">.</span>london
      </span>
    </span>
  )
}
