import SectionHeading from "./SectionHeading";

const skillGroups = [
  { label: "Language", items: ["TypeScript"] },
  {
    label: "Frontend & mobile",
    items: ["React", "Next.js", "React Native", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & real-time",
    items: ["Express.js", "NestJS", "GraphQL", "tRPC", "Socket.io", "BullMQ"],
  },
  {
    label: "Data & storage",
    items: ["PostgreSQL", "MongoDB", "Prisma", "Sequelize", "Supabase", "Firebase"],
  },
  { label: "Testing & QA", items: ["Jest", "Playwright", "Supertest", "K6", "JMeter"] },
  { label: "Automation", items: ["n8n"] },
  {
    label: "DevOps",
    items: [
      "Docker",
      "Railway",
      "AWS",
      "Terraform",
      "Ansible",
      "Vagrant",
      "Linux Server",
      "Kubernetes",
      "Jenkins",
      "Grafana",
      "Prometheus",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="on-ink border-b border-ink bg-ink text-paper">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading index="02" title="Skills" tone="ink" />

        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="border-t border-paper/25 pt-4">
              <h3 className="font-display text-base italic text-paper-muted">{group.label}</h3>
              <ul className="mt-3 space-y-1 font-display text-xl leading-snug sm:text-2xl">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
