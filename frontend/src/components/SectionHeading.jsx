import Reveal from "./Reveal";

export default function SectionHeading({
  badge,
  title,
  subtitle,
  center = true,
  light = false,
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl mb-14`}>
      {badge && (
        <Reveal direction="up">
          <span className="badge mb-4">{badge}</span>
        </Reveal>
      )}
      <Reveal direction="up" delay={0.1}>
        <h2
          className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight ${
            light ? "text-white" : "text-white"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal direction="up" delay={0.2}>
          <p className="mt-5 text-slate-400 text-base md:text-lg leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
