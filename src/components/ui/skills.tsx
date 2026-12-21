import { skills, tooling } from "@/lib/portfolio";

import { SectionTitle } from "./sectionTitle";

export function Skills() {
  return (
    <section className="wrap section split" id="skills">
      <div>
        <SectionTitle icon="skills" title="Skills" />
        <p className="aside">{tooling}</p>
      </div>
      <div>
        {skills.map(({ name, tools }) => (
          <div className="skill-group" key={name}>
            <h3>{name}</h3>
            <ul className="tags">
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
