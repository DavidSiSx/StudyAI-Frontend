interface DividerTextProps {
  text?: string
}

export function DividerText({ text = 'o continuar con' }: DividerTextProps) {
  return (
    <div className="relative flex items-center gap-4 my-2" role="separator">
      <div className="flex-1 h-px bg-outline-variant" />
      <span className="text-label-sm text-on-surface-variant uppercase tracking-wider shrink-0">
        {text}
      </span>
      <div className="flex-1 h-px bg-outline-variant" />
    </div>
  )
}
