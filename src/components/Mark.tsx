type MarkProps = { className?: string }

/** Josiah's J mark. Decorative: pair it with text or an aria-label. */
export function Mark({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 118 114" fill="currentColor" aria-hidden="true">
      <path d="M21 0h97v93l-21 21H21L0 93V40h21v39l14 14h49l13-14V22H21z" />
      <path d="M43 41h34v34H43z" />
    </svg>
  )
}
