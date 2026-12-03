import React from "react";
import {bigProjects} from "../../portfolio";

export default function StartupProject() {
  if (!bigProjects.display) return null;

  return (
    <section
      className="portfolio-section"
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <div className="frame">
        <div data-reveal>
          <h2 id="projects-title">{bigProjects.title}</h2>
          <p className="section-intro">{bigProjects.subtitle}</p>
        </div>
        <ul className="card-grid capability-grid" data-reveal-group>
          {bigProjects.projects.map(({projectName, stack, projectDesc}) => (
            <li className="panel capability detail-card" key={projectName} data-reveal>
              <div>
                <h3>{projectName}</h3>
                <p><strong>{stack}</strong></p>
                <p>{projectDesc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
