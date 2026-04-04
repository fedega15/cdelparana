interface UrloLogoProps {
  color?: string
  className?: string
  width?: number
}

export default function UrloLogo({ color = '#2C2820', className = '', width = 120 }: UrloLogoProps) {
  const height = Math.round(width * 0.35)
  return (
    <svg
      viewBox="-20 0 410 120"
      width={width}
      height={height}
      className={className}
      aria-label="URLO"
    >
      <text
        x="170"
        y="92"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif"
        fontSize="110"
        fontWeight="300"
        letterSpacing="18"
        fill={color}
      >
        URLO.
      </text>
    </svg>
  )
}
