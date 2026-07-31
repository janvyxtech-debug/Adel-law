import Link from "next/link";

export default function TeamCard({
  name,
  role,
  initials,
  experience,
  href,
}: {
  name: string;
  role: string;
  initials: string;
  experience?: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="aspect-[3/3.4] relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-black-card to-black">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, rgba(201,169,97,0.15), transparent 65%)",
          }}
        />
        <span className="relative font-cairo font-extrabold text-6xl text-gold-dim/60">
          {initials}
        </span>
      </div>
      <div className="p-7 text-center">
        <h3 className="font-cairo font-bold text-lg mb-1">{name}</h3>
        <p className="text-gold text-xs tracking-wide mb-4">{role}</p>
        {experience && (
          <p className="text-muted text-xs leading-6">{experience}</p>
        )}
      </div>
    </>
  );

  return (
    <div className="border border-gold/10 hover:border-gold-dim bg-black transition-all duration-300 hover:-translate-y-1.5">
      {href ? (
        <Link href={href} className="block">
          {inner}
        </Link>
      ) : (
        <div>{inner}</div>
      )}
    </div>
  );
}
