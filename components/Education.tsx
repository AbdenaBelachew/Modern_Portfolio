import { GraduationCap } from 'lucide-react';
import { education } from '@/data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="education-title" label="06 — Education" title="Formal grounding in computing and business." />
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08}>
              <div data-spotlight className="h-full rounded-md border border-line bg-surface p-7 shadow-card md:p-9">
                <GraduationCap size={22} aria-hidden className="text-accent" />
                <p className="mt-6 font-mono text-xs text-muted">{e.period}</p>
                <h3 className="mt-2 text-2xl leading-snug font-medium">{e.degree}</h3>
                <p className="mt-1.5 text-muted">{e.school}</p>
                <p className="mt-6 inline-block border-t border-dashed border-line pt-4 font-mono text-sm text-accent">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
