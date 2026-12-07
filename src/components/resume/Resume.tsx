"use client";

import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { resume, type ResumeEntry } from "@/data/resume";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

function Sep() {
  return <span aria-hidden className="px-2 text-ink-3">|</span>;
}

function Joined({ items }: { items: ReactNode[] }) {
  return (
    <>
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && <Sep />}
          {item}
        </span>
      ))}
    </>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="mt-10 first:mt-0">
      <h3 className="border-b border-line-strong pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{title}</h3>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

function Entry({ e }: { e: ResumeEntry }) {
  const head: ReactNode[] = [<strong key="t" className="font-semibold text-ink">{e.title}</strong>, ...e.meta];
  if (e.link)
    head.push(
      <a key="l" href={e.link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
        {e.link.label}
      </a>,
    );
  return (
    <div className="mt-6 first:mt-0">
      <p className="text-[15px] leading-relaxed text-ink-2">
        <Joined items={head} />
      </p>
      {(e.date || e.stack) && <p className="mt-0.5 text-sm italic text-ink-2">{e.date ?? e.stack}</p>}
      <ul className="mt-3 space-y-2">
        {e.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
            <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Resume() {
  const { t } = useLang();

  return (
    <section id="cv" aria-labelledby="cv-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          id="cv-title"
          index="05"
          eyebrow={t(ui.cv.eyebrow)}
          lines={[t(ui.cv.title)]}
          aside={
            <div className="flex flex-col items-start gap-5">
              <p className="max-w-sm text-base leading-relaxed text-ink-2">{t(ui.cv.body)}</p>
              <ButtonLink href={site.resume} external variant="ghost" icon={<Download size={16} strokeWidth={1.8} aria-hidden />}>
                {t(ui.cv.download)}
              </ButtonLink>
            </div>
          }
        />

        <article lang="en" aria-label={resume.name} className="mx-auto mt-14 max-w-4xl rounded-3xl border border-line bg-bg-2/70 p-6 sm:p-10 md:mt-20 md:p-14">
          <Reveal className="text-center">
            <p className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink">{resume.name}</p>
            <p className="mt-2 text-base text-ink">
              <Joined items={resume.headline} />
            </p>
            <p className="mt-2 text-sm text-ink-2">
              <Joined items={resume.location} />
            </p>
            <p className="mt-1 break-words text-sm text-ink-2">
              <Joined
                items={resume.contact.map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-accent">
                    {c.label}
                  </a>
                ))}
              />
            </p>
          </Reveal>

          <div className="mt-12">
            <Block title={t(ui.cv.profile)}>
              <p className="text-[15px] leading-relaxed text-ink-2">{resume.profile}</p>
            </Block>

            <Block title={t(ui.cv.skills)}>
              <dl className="space-y-2">
                {resume.skills.map((s) => (
                  <div key={s.label} className="grid gap-1 text-[15px] leading-relaxed sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-ink">{s.label}:</dt>
                    <dd className="text-ink-2">
                      {s.lines.map((l) => (
                        <p key={l}>{l}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title={t(ui.cv.experience)}>
              {resume.experience.map((e) => (
                <Entry key={e.title} e={e} />
              ))}
            </Block>

            <Block title={t(ui.cv.projects)}>
              {resume.projects.map((e) => (
                <Entry key={e.title} e={e} />
              ))}
            </Block>

            <Block title={t(ui.cv.education)}>
              {resume.education.map((ed) => (
                <p key={ed.strong} className="text-[15px] leading-relaxed text-ink-2">
                  <Joined items={[<strong key="s" className="font-semibold text-ink">{ed.strong}</strong>, ...ed.rest]} />
                </p>
              ))}
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">
                <Joined items={resume.languages} />
              </p>
            </Block>
          </div>
        </article>
      </div>
    </section>
  );
}
