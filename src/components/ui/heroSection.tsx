import { ArrowDown, Github, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";

import { about } from "@/lib/portfolio";

export function HeroSection() {
  return (
    <section className="intro">
      <div className="wrap hero">
        <div className="bio">
          <div className="location">
            <MapPin size={16} /> {about.location}
          </div>
          <h1>
            {about.name}
            <span className="period">.</span>
          </h1>
          <p className="role">
            {about.role}
            <span aria-hidden="true" />
          </p>
          <p className="summary">{about.intro}</p>
          <div className="links">
            <a className="button primary" href="#projects">
              View projects <ArrowDown size={18} />
            </a>
            <a
              className="button square"
              href={about.social.github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={21} />
            </a>
            <a
              className="button square"
              href={about.social.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={21} />
            </a>
          </div>
        </div>
        <div className="workstation" aria-hidden="true">
          <Image
            src="/art/workstation.png"
            alt=""
            width={472}
            height={368}
            unoptimized
            priority
          />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}
