
const experience = [
  {
    number: "01",
    role: "Product Designer",
    organisation: "Dala Innovations",
    period: "Jul 2025 — Feb 2026",
    type: "Professional experience",
    description:
      "Worked across healthcare and fintech product experiences, contributing to interface design, prototyping and collaboration with developers.",
  },
  {
    number: "02",
    role: "Product Designer",
    organisation: "Hoop Interactive",
    period: "Nov 2025 — Feb 2026",
    type: "Project-based",
    description:
      "Contributed to visual product design work, including a desktop homepage design for Khayest Cosmetics.",
  },
  {
    number: "03",
    role: "Product Design Intern",
    organisation: "GAO Tech Inc",
    period: "Apr 2025 — May 2025",
    type: "Internship",
    description:
      "Gained practical experience contributing to digital product design work in a collaborative environment.",
  },
];

const education = [
  {
    title: "Frontend Development",
    organisation: "Tecton Academy",
    period: "Training",
  },
  {
    title: "Product Design",
    organisation: "PDU Africa",
    period: "Jul 2024 — Dec 2024",
  },
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <span className="section-label">04 / EXPERIENCE</span>
        <h2>
          Where I've
          <br />
          <span>worked.</span>
        </h2>
        <p>
          A selection of the teams, projects and learning experiences that
          have shaped how I approach product design.
        </p>
      </div>

      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-item" key={item.number}>
            <span className="experience-number">{item.number}</span>

            <div className="experience-content">
              <div className="experience-title-row">
                <h3>{item.role}</h3>
                <span className="experience-period">{item.period}</span>
              </div>

              <div className="experience-meta">
                <span>{item.organisation}</span>
                <span>{item.type}</span>
              </div>

              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="education-block">
        <div className="education-heading">
          <span className="section-label">LEARNING</span>
          <h3>Education & training</h3>
        </div>

        <div className="education-list">
          {education.map((item) => (
            <div className="education-item" key={item.organisation}>
              <div>
                <h4>{item.title}</h4>
                <p>{item.organisation}</p>
              </div>
              <span>{item.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
