import { expedition } from "@/config/expedition";
import type { Dictionary } from "@/i18n/dictionaries";
import { Placeholder } from "../Placeholder";
import { Logo } from "../Logo";
import { Photo } from "../Photo";

export function Author({ dict }: { dict: Dictionary }) {
  const a = dict.author;
  return (
    <section id="author" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
        {expedition.authorPhoto ? (
          <div className="relative">
            <Photo src={expedition.authorPhoto} alt={`${a.name} — ${a.role}`} className="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 45vw" />
            <span aria-hidden className="absolute -bottom-3 -right-3 -z-10 h-full w-full border-2 border-flame" />
          </div>
        ) : (
        <div className="dots relative flex aspect-[4/5] items-end bg-coal-2 p-6">
          <Logo className="absolute right-6 top-6 w-20 text-line" />
          <span className="font-head text-[clamp(3rem,8vw,6rem)] font-bold uppercase leading-none text-line">AG</span>
          <span className="absolute bottom-6 right-6">
            <Placeholder label={a.photoPlaceholder} />
          </span>
        </div>
        )}
        <div className="rv flex flex-col justify-center">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="rv mt-4 text-[clamp(2.4rem,6vw,4.6rem)] font-bold uppercase leading-[0.95]">{a.name}</h2>
          <p className="mt-4 font-head text-xl uppercase tracking-wider text-flame">{a.role}</p>
          {a.bio ? <p className="mt-6 text-lg text-fg/85">{a.bio}</p> : <p className="mt-6"><Placeholder label={a.bioPlaceholder} /></p>}
          <div className="mt-10 border border-line p-6">
            <p className="text-xs uppercase tracking-widest text-muted">{a.themeLabel}</p>
            <p className="mt-3 font-head text-2xl font-semibold leading-tight">{a.theme}</p>
          </div>
          <h3 className="mt-10 text-xs font-normal uppercase tracking-widest text-muted">{a.sessionsTitle}</h3>
          <ul className={`mt-4 grid gap-px bg-line ${a.sessions.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {a.sessions.map((s) => (
              <li key={s.title} className="bg-coal p-5">
                <p className="text-sm text-flame">{s.when}</p>
                <p className="mt-2 font-head text-xl font-semibold uppercase">{s.title}</p>
                {s.topic && <p className="mt-2 text-fg/80">{s.topic}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-head text-lg uppercase tracking-wide">{a.total}</p>
        </div>
      </div>
    </section>
  );
}
