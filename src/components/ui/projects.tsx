"use client";

import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { projects } from "@/lib/portfolio";

import { SectionTitle } from "./sectionTitle";

function Project({ project }: { project: (typeof projects)[number] }) {
  const { name, description, art, livePreview, stack, sourceCode } = project;
  return (
    <article className={art ? "project" : "archive-project"}>
      {art && (
        <a
          className={`cover ${art}`}
          href={livePreview}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Try ${name}`}
          tabIndex={-1}
        >
          <Image
            src={`/art/${art}.png`}
            alt=""
            width={232}
            height={152}
            unoptimized
          />
        </a>
      )}
      <div className="details">
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className="tags">
          {stack.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="project-links">
        {livePreview && (
          <a
            href={livePreview}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} live demo`}
          >
            Live demo <ArrowUpRight size={16} />
          </a>
        )}
        <a
          href={sourceCode}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} source on GitHub`}
        >
          <Github size={16} /> Code
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="projects" className="wrap section">
      <div className="section-header">
        <SectionTitle
          icon="folder"
          title={expanded ? "All projects" : "Selected projects"}
        />
        <button
          aria-expanded={expanded}
          aria-controls="archive"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show fewer" : "View all projects"}{" "}
          <ChevronDown size={17} />
        </button>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => p.art)
          .map((project) => (
            <Project key={project.name} project={project} />
          ))}
      </div>
      <div id="archive" hidden={!expanded}>
        {projects
          .filter((p) => !p.art)
          .map((project) => (
            <Project key={project.name} project={project} />
          ))}
      </div>
    </section>
  );
}
