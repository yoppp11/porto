import Image from "next/image";
import ProfilePhoto from "../WhatsApp Image 2026-09-16 at 19.06.49.jpeg";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/yoppp11" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yofi-nurkolifah-807977270/" },
  { label: "Email", href: "mailto:yopinur040903@gmail.com" },
];

export default function Hero() {
  return (
    <section id="top" className="border-b border-ink/20">
      <div className="mx-auto grid w-full max-w-[86rem] gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-x-12 lg:px-12 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-8">
          <p className="flex flex-wrap items-baseline gap-x-3 text-sm text-ink-soft">
            <span className="font-medium text-ink">Fullstack web developer</span>
            <span aria-hidden="true">/</span>
            <span>Indonesia</span>
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,10.5vw,8rem)] font-semibold leading-[0.88] tracking-[-0.035em]">
            Yofi
            <br />
            Nurkolifah
          </h1>
        </div>

        <div className="lg:col-span-8">
          <p className="max-w-[46ch] text-xl leading-relaxed sm:text-2xl">
            I build web applications from the interface down to the database, mostly in TypeScript,
            React, Next.js, and NestJS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center border border-ink bg-ink px-6 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent"
            >
              See the projects
            </a>
            <a
              href="mailto:yopinur040903@gmail.com"
              className="inline-flex min-h-12 items-center border border-ink px-6 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
            >
              Email me
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-ink/20 pt-4 text-sm">
            {socialLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
                  >
                    {link.label}
                    {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <figure className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="border border-ink/25 bg-paper-deep p-2">
            <Image
              src={ProfilePhoto}
              alt="Yofi Nurkolifah standing outdoors on a path"
              width={853}
              height={1280}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-display text-sm italic text-ink-soft">
            Yofi Nurkolifah, fullstack web developer.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
