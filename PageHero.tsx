import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-24 grid-glow overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 800px 420px at 50% 0%, rgba(201,169,97,0.10), transparent 65%)",
        }}
      />
      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3 text-gold font-cairo text-xs tracking-[3px] mb-5">
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-gold" />
            {eyebrow}
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-gold" />
          </div>
          <h1 className="font-cairo font-extrabold text-3xl md:text-5xl leading-relaxed md:leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-muted mt-5 text-base md:text-lg leading-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
