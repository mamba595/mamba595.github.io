interface SectionHeadingProps {
  id?: string
  title: string
  description?: string
}

export function SectionHeading({
  id,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h1 id={id}>{title}</h1>
      {description ? <p>{description}</p> : null}
    </header>
  )
}
