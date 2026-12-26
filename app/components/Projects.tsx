import { type StaticImageData } from "next/image";
import CollabSpace from "../collab-space.png";
import ContentCreationN8n from "../content-creation-n8n.png";
import FoodDelivery from "../food-delivery.png";
import Workflow1 from "../workflow-1.png";
import Workflow2 from "../workflow-2.png";
import ProjectImages from "./ProjectImages";
import SectionHeading from "./SectionHeading";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: StaticImageData;
  gallery?: { src: StaticImageData; alt: string }[];
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    title: "Content Creation N8N",
    description:
      "An n8n automation workflow that turns a short form into a ready-to-download short video. DeepSeek directs the scenes, then image and video generation, voice-over, and subtitle timing run asynchronously while the page polls for the finished result.",
    technologies: ["HTML", "CSS", "JavaScript", "n8n", "DeepSeek", "Kie.ai", "ElevenLabs", "CloudConvert"],
    image: ContentCreationN8n,
    gallery: [
      {
        src: Workflow1,
        alt: "Main n8n workflow for scene direction, video generation, and voice-over",
      },
      {
        src: Workflow2,
        alt: "Status webhook workflow that returns the finished video",
      },
    ],
    github: "https://github.com/yoppp11/content-creation-n8n",
    live: "https://content-creation-n8n.vercel.app/",
  },
  {
    title: "Food Delivery",
    description:
      "A food ordering platform with four roles: customer, merchant, driver, and admin. Orders update in real time over Socket.io, and checkout goes through the Pakasir payment gateway.",
    technologies: [
      "React",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Socket.io",
      "Pakasir",
      "Prisma",
      "shadcn/ui",
      "i18next",
      "React Query",
      "Docker",
    ],
    image: FoodDelivery,
    github: "https://github.com/yoppp11/food-delivery-platform",
    live: "https://food-delivery-platform-virid.vercel.app/",
  },
  {
    title: "Collab Space",
    description:
      "A real-time collaboration app for editing documents together, with live chat and presence indicators. WebSocket connections keep every open client in sync.",
    technologies: ["Next.js", "Django", "PostgreSQL", "Docker", "Redis", "Daphne"],
    image: CollabSpace,
    github: "https://github.com/yoppp11/collab-space-server",
    live: "https://collab-space-client.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-ink/20">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading index="04" title="Projects" />

        <div className="mt-12 space-y-16 lg:space-y-24">
          {projects.map((project, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <article
                key={project.title}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-12"
              >
                <figure
                  className={`border border-ink/25 bg-paper-deep lg:col-span-7 ${
                    imageFirst ? "" : "lg:order-2"
                  }`}
                >
                  <ProjectImages
                    images={[
                      { src: project.image, alt: `Screenshot of ${project.title}` },
                      ...(project.gallery ?? []),
                    ]}
                    sizes="(min-width: 1024px) 58vw, (min-width: 640px) 90vw, 100vw"
                  />
                </figure>

                <div className={`lg:col-span-5 ${imageFirst ? "" : "lg:order-1"}`}>
                  <p className="font-display text-4xl leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-[48ch] leading-relaxed text-ink-soft">
                    {project.description}
                  </p>
                  <p className="mt-5 text-sm text-ink-soft">{project.technologies.join(" · ")}</p>

                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm font-medium">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
                    >
                      Open live site
                      <span className="sr-only">
                        {" "}
                        for {project.title} (opens in a new tab)
                      </span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
                    >
                      Source on GitHub
                      <span className="sr-only">
                        {" "}
                        for {project.title} (opens in a new tab)
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
