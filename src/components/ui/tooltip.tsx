import { cloneElement, useId } from 'react'

export function Tooltip({
  label,
  children,
}: {
  label: string
  children: React.ReactElement<{ 'aria-labelledby'?: string }>
}) {
  const id = useId()
  const anchorName = `--tooltip-${id.replace(/[^\w-]/g, '')}`

  return (
    <span
      data-tooltip=""
      className="inline-flex"
      style={{ '--tooltip-anchor': anchorName } as React.CSSProperties}
    >
      {cloneElement(children, { 'aria-labelledby': id })}
      <span
        id={id}
        role="tooltip"
        className="rounded-base border-border bg-main font-base text-main-foreground z-50 overflow-hidden border-2 px-3 py-1.5 text-sm"
      >
        {label}
      </span>
    </span>
  )
}
