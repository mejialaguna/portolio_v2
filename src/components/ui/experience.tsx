import { experience } from "@/lib/portfolio";

import { SectionTitle } from "./sectionTitle";

export function Experience() {
  return (
    <section className="wrap section split" id="experience">
      <div>
        <SectionTitle icon="work" title="Experience" />
        <p className="aside">
          5+ years in front-end and full-stack development. Fluent in English
          and Spanish.
        </p>
      </div>
      <div>
        {experience.map(({ company, role, dates, description }) => (
          <article className="job" key={company}>
            <div className="job-header">
              <h3>{company}</h3>
              <span>{dates}</span>
            </div>
            <strong>{role}</strong>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
