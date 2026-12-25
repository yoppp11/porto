import SectionHeading from "./SectionHeading";

const details = [
  { label: "Based in", value: "Indonesia" },
  { label: "Role", value: "Fullstack web developer" },
  { label: "Focus", value: "Web apps, real-time features, payment integration" },
  { label: "Core stack", value: "TypeScript, React, Next.js, NestJS, Express, PostgreSQL, Docker" },
];

export default function About() {
  return (
    <section id="about" className="border-b border-ink/20">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading index="01" title="About" />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <p className="max-w-[24ch] font-display text-2xl leading-snug sm:text-3xl md:text-4xl">
              I build web applications end to end, from the interface people use to the API and
              database behind it.
            </p>
            <div className="mt-8 max-w-[62ch] space-y-5 text-base leading-relaxed text-ink-soft md:text-lg">
              <p>
                Most of my work is in TypeScript. On the front end I reach for React and Next.js,
                with Tailwind CSS and shadcn/ui for the interface layer. On the back end I use
                Express and NestJS with PostgreSQL or MongoDB, and I write tests with Jest,
                Supertest, and Playwright.
              </p>
              <p>
                I have worked in remote and on-site teams and as a freelancer. The projects on this
                page show what that looks like in practice: a food delivery platform with four user
                roles and real-time order updates, an online ordering site for a Minang food
                business with a payment gateway, and a real-time collaboration app.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="font-display text-base italic text-ink-soft">At a glance</p>
            <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15 text-sm">
              {details.map((detail) => (
                <div key={detail.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                  <dt className="text-ink-soft">{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
