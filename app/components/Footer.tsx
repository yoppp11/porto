const footerLinks = [
  { label: "Email", href: "mailto:yopinur040903@gmail.com", external: false },
  { label: "GitHub", href: "https://github.com/yoppp11", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yofi-nurkolifah-807977270/", external: true },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <p className="font-display text-lg font-semibold">Yofi Nurkolifah</p>
          <p className="mt-1 text-sm text-ink-soft">Fullstack web developer, Indonesia</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
                >
                  {link.label}
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#top"
                className="inline-flex min-h-11 min-w-11 items-center justify-center underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent hover:decoration-2"
              >
                Back to top
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-sm text-ink-soft">© {currentYear} Yofi Nurkolifah</p>
      </div>
    </footer>
  );
}
