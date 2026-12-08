import type { ProjectItem } from "@/src/types/agency";
import { ArrowUpRightIcon, HexagonIcon } from "@/src/components/ui/IconPrimitives";

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Case study card presenting project architecture, tech stack, and measurable outcome.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#152429] p-6 transition-colors duration-200 hover:border-[#00A859]/55">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A859]/15 px-3 py-1 text-xs font-semibold text-[#2BE086]">
            <HexagonIcon className="size-3 text-[#00A859]" />
            <span>{project.accentTag}</span>
          </span>
          <a
            href="#contact"
            aria-label={`Inquire about ${project.title}`}
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors group-hover:border-[#00A859] group-hover:bg-[#00A859] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
          >
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>

        <p className="mt-4 text-xs font-medium tracking-wide text-[#8FA2A7] uppercase">
          {project.category}
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A8B9BD]">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="text-xs font-semibold text-[#2BE086]">
          Result: <span className="text-white">{project.outcome}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#0F1C20] px-2.5 py-1 text-[11px] font-medium text-[#B8C7CA]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
