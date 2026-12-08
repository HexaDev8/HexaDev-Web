import { FEATURED_PROJECTS } from "@/src/data/showcase";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

/**
 * Featured Projects showcase covering Web, Mobile, and Windows Desktop deliveries.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          id="projects-heading"
          prefix="Selected"
          highlight="Projects"
          subtitle="Real-world software, mobile, and desktop systems crafted with clean architecture and measurable business outcomes."
        />
        <ActionPillButton href="#contact" variant="emerald" withArrowBadge className="shrink-0">
          Start Similar Build
        </ActionPillButton>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
