import SectionHeading from './SectionHeading';
import ProjectsBrowser from './ProjectsBrowser';

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="work-title"
          label="04 — Featured projects"
          title="Systems built for the way a bank actually runs."
          intro="Most of this work lives inside organizations, behind corporate sign-in. Each case study covers the problem, the approach and the stack. Details I haven't confirmed are marked as placeholders."
        />
        <ProjectsBrowser />
      </div>
    </section>
  );
}
