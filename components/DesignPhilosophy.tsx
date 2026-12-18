
const principles = [
  {
    number: "01",
    title: "Understand first.",
    description:
      "Start with the problem, the people experiencing it and the context in which it exists.",
  },
  {
    number: "02",
    title: "Make it clear.",
    description:
      "Organise information and interactions so people can understand what matters and what to do next.",
  },
  {
    number: "03",
    title: "Think beyond the screen.",
    description:
      "Consider responsiveness, implementation and the details that shape the complete product experience.",
  },
];

export default function DesignPhilosophy() {
  return (
    <section className="design-philosophy">
      <div className="section-heading">
        <span className="section-label">MY DESIGN PHILOSOPHY</span>
        <h2>
          Thoughtful by
          <br />
          <span>design.</span>
        </h2>
      </div>

      <div className="philosophy-list">
        {principles.map((principle) => (
          <article className="philosophy-item" key={principle.number}>
            <span className="philosophy-number">{principle.number}</span>

            <div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
