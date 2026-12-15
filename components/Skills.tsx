import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import StackExplorer from './StackExplorer';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-surface py-20 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          label="03 — Technical skills"
          title="Grouped by what the work actually needs."
          intro="Pick a category, then a technology to see which projects on this page use it."
        />
        <Reveal>
          <StackExplorer />
        </Reveal>
      </div>
    </section>
  );
}
