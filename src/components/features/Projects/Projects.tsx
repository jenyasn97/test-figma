import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    id: 1,
    title: "Project Name",
    description:
      "I created this personal project in order to show how to create an interface in Figma using a portfolio as an example.",
    imageSrc: "/portfolio/project1-427694.png",
    imageAlt: "Project 1",
    imagePosition: "right" as const,
  },
  {
    id: 2,
    title: "Project Name",
    description:
      "What was your role, your deliverables, if the project was personal, freelancing.",
    imageSrc: "/portfolio/project2.png",
    imageAlt: "Project 2",
    imagePosition: "left" as const,
  },
  {
    id: 3,
    title: "Project Name",
    description:
      "You can also add in this description the type of the project, if it was for web, mobile, electron.",
    imageSrc: "/portfolio/project3.png",
    imageAlt: "Project 3",
    imagePosition: "right" as const,
  },
];

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 flex flex-col items-center gap-12 bg-gray px-4 py-12 sm:gap-16 sm:px-6 sm:py-16 md:gap-20 md:px-12 lg:px-[222px] lg:py-16">
      <SectionTitle>Projects</SectionTitle>

      <div className="flex w-full max-w-[992px] flex-col gap-8 sm:gap-12">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
            imagePosition={project.imagePosition}
          />
        ))}
      </div>
    </section>
  );
}
