import React from "react";
import {workExperiences} from "../../portfolio";

export default function WorkExperience() {
  if (!workExperiences.display) return null;

  return (
    <section
      className="portfolio-section"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
    >
      <div className="frame">
        <div data-reveal>
          <h2 id="experience-title">Work Experience</h2>
        </div>
        <ul className="card-grid capability-grid" data-reveal-group>
          {workExperiences.experience.map(({role, company, date, desc}) => (
            <li className="panel capability detail-card" key={company + date} data-reveal>
              <div>
                <h3>{role}</h3>
                <p><strong>{company + " · " + date}</strong></p>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
