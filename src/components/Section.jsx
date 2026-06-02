function Section({ id, eyebrow, title, children }) {
  return (
    <section className="content-section" id={id}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default Section
