/** Two-letter initials from the display name, falling back to the e-mail. */
function initialsOf(displayName: string | null | undefined, email: string): string {
  const source = (displayName ?? '').trim()
  if (source) {
    const parts = source.split(/\s+/).filter(Boolean)
    const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : source.slice(0, 2)
    return letters.toUpperCase()
  }
  return email.slice(0, 2).toUpperCase()
}

export default function Avatar({
  displayName,
  email,
  size = 'md',
}: {
  displayName?: string | null
  email: string
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      {initialsOf(displayName, email)}
    </span>
  )
}
