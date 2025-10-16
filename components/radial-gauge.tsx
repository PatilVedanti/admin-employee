import type * as React from "react"

type Props = {
  value: number // 0-100
  size?: number
  thickness?: number
  className?: string
  label?: string
  valueText?: string
}

/**
 * RadialGauge
 * Renders a conic-gradient ring using currentColor for the progress segment.
 */
export function RadialGauge({ value, size = 152, thickness = 12, className, label, valueText }: Props) {
  const clamped = Math.max(0, Math.min(100, value))
  const ring = {
    background: `conic-gradient(currentColor ${clamped}%, hsl(var(--muted)) ${clamped}% 100%)`,
  } as React.CSSProperties

  return (
    <div
      className={["relative inline-grid place-items-center text-primary", className].filter(Boolean).join(" ")}
      style={{ width: size, height: size }}
      aria-label={label}
      role="img"
    >
      <div className="absolute inset-0 rounded-full" style={ring} />
      <div
        className="absolute rounded-full bg-background"
        style={{
          inset: thickness,
        }}
      />
      <div className="relative z-10 text-center px-2">
        {label ? <div className="text-[11px] leading-tight text-muted-foreground">{label}</div> : null}
        {valueText ? <div className="text-xl font-bold">{valueText}</div> : null}
      </div>
    </div>
  )
}
