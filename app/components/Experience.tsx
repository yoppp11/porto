import SectionHeading from "./SectionHeading";

const experiences = [
  {
    role: "Fullstack Developer",
    type: "Full-time",
    period: "10 months",
    location: "Argentina",
    workLocation: "Remote",
    description:
      "Maintained a web application built with Next.js and NestJS. Worked on features end to end, wrote tests with Jest and Supertest, added background jobs with BullMQ, ran load tests with K6, and worked with Docker.",
    technologies: [
      "NestJS",
      "TypeScript",
      "Next.js",
      "SQL Server",
      "TypeORM",
      "Jest",
      "Supertest",
      "BullMQ",
      "K6",
      "Docker",
    ],
  },
  {
    role: "Fullstack Developer",
    type: "Full-time",
    period: "1 year 5 months",
    location: "Indonesia",
    workLocation: "On-site",
    description:
      "Built and maintained web applications with React, Next.js, and Express. Worked with PostgreSQL through Prisma, validated requests with Zod, and covered features with Jest, Supertest, and Playwright. Ran load tests with K6 and used Docker and Railway.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Playwright",
      "Jest",
      "Supertest",
      "BullMQ",
      "K6",
      "Docker",
      "Railway",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    type: "Freelance",
    period: "1 year",
    location: "Indonesia",
    workLocation: "Remote",
    description:
      "Built custom web applications for clients from requirements through deployment. Shipped full-stack apps with React, Express, and Firebase, integrated Midtrans payments, and added real-time features.",
    technologies: ["Express", "React", "TypeScript", "Firebase", "Midtrans"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b border-ink/20">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading index="03" title="Experience" />

        <ol className="mt-10">
          {experiences.map((job) => (
            <li
              key={`${job.role}-${job.period}-${job.location}`}
              className="grid gap-4 border-t border-ink/20 py-8 md:grid-cols-12 md:gap-x-12"
            >
              <div className="md:col-span-3">
                <p className="font-display text-2xl leading-tight">{job.period}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {[job.type, job.workLocation, job.location].join(" · ")}
                </p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl font-semibold leading-tight md:text-3xl">
                  {job.role}
                </h3>
                {job.company && <p className="mt-1 text-sm text-ink-soft">{job.company}</p>}
                <p className="mt-3 max-w-[62ch] leading-relaxed text-ink-soft">{job.description}</p>
                <p className="mt-4 text-sm text-ink-soft">{job.technologies.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
