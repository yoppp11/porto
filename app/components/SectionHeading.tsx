type SectionHeadingProps = {
  index: string;
  title: string;
  tone?: "paper" | "ink";
};

export default function SectionHeading({ index, title, tone = "paper" }: SectionHeadingProps) {
  const isInk = tone === "ink";

  return (
    <div
      className={`flex items-baseline justify-between gap-6 border-b pb-4 ${
        isInk ? "border-paper/25" : "border-ink/25"
      }`}
    >
      <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className={`text-sm tabular-nums ${isInk ? "text-accent-light" : "text-accent"}`}>
        {index} / 05
      </p>
    </div>
  );
}
