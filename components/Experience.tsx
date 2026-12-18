
"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    date: "JUL 2025 — FEB 2026",
    company: "Dala Innovations",
    role: "Product Designer",
    type: "Product design",
  },
  {
    date: "NOV 2025 — FEB 2026",
    company: "Hoop Interactive",
    role: "Product Designer · Project-based",
    type: "Agency projects",
  },
  {
    date: "APR 2025 — MAY 2025",
    company: "GAO Tech Inc",
    role: "Product Design Intern",
    type: "Internship",
  },
  {
    date: "TRAINING",
    company: "Tecton Academy",
    role: "Frontend Development Training",
    type: "Development",
  },
  {
    date: "JUL 2024 — DEC 2024",
    company: "PDU Africa",
    role: "Product Design Training",
    type: "Design",
  },
];

export default function Experience() {
  return (
    <section className="experience-section section-wrap">
      <motion.div
        className="section-heading compact"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <span className="eyebrow">04 / EXPERIENCE & LEARNING</span>
          <h2>
            Learning by<br />
            <em>making.</em>
          </h2>
        </div>
        <p>
          Experience across product design teams, project-based collaborations,
          and continued technical learning.
        </p>
      </motion.div>

      <div className="timeline">
        {experiences.map((item, index) => (
          <motion.div
            className="timeline-item"
            key={item.company}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              delay: index * 0.12,
              ease: "easeOut",
            }}
          >
            <span>{item.date}</span>
            <div>
              <h3>{item.company}</h3>
              <p>{item.role}</p>
            </div>
            <span>{item.type}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
