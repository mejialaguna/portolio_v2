import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import {
  about,
  experience,
  helpCenter,
  skills,
  tooling,
} from '@/lib/portfolio';

import { PrintButton } from './printButton';

export const metadata = { title: `${about.name} | Résumé` };

export default function Resume() {
  return (
    <main className="cv wrap">
      <div className="cv-actions">
        <Link href="/">
          <ArrowLeft size={16} /> Portfolio
        </Link>
        <PrintButton />
      </div>
      <h1>{about.name}</h1>
      <div className="cv-links">
        <span>{about.location}</span>
        <a href={about.social.github}>GitHub</a>
        <a href={about.social.linkedin}>LinkedIn</a>
        <Link href="/#contact">Contact</Link>
      </div>
      <p>
        {about.role} with 5+ years in front-end and full-stack development.{' '}
        {about.intro} I speak English and Spanish.
      </p>
      <h2>Experience</h2>
      {experience.map(({ company, role, dates, description }) => (
        <article key={company}>
          <h3>
            {company} · {role}
            <span>{dates}</span>
          </h3>
          <p>{description}</p>
        </article>
      ))}
      <h2>AI engineering & developer tools</h2>
      <p>{tooling}</p>
      <p>
        <a href={helpCenter.livePreview}>AI Help Center</a> streams answers with
        paragraph citations. Its{' '}
        <a href={helpCenter.sourceCode}>evaluation suite</a> checks answer
        quality across 41 cases.
      </p>
      <h2>Skills</h2>
      {skills.map(({ name, tools }) => (
        <p key={name}>
          <strong>{name}</strong> · {tools.join(', ')}
        </p>
      ))}
      <h2>Education</h2>
      <p>Rutgers University · Full Stack Web Development</p>
      <p>Unicit University, Managua · Two years completed</p>
    </main>
  );
}
