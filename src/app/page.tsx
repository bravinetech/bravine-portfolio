import { FaCircleCheck } from "react-icons/fa6";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import {
  about,
  certifications,
  profile,
  skills,
  timeline,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />

        {/* About */}
        <Section id="about" title="About me" number="01">
          <Reveal>
            <div className="space-y-4 text-muted">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
              <p className="leading-relaxed">
                Based in{" "}
                <span className="text-foreground">{profile.location}</span>.
              </p>
            </div>
          </Reveal>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills & tools" number="02">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((group, i) => (
              <Reveal key={group.category} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <h3 className="mb-4 font-mono text-sm text-primary">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-background px-3 py-1.5 text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience & education" number="03">
          <ol className="relative border-l border-border">
            {timeline.map((item, i) => (
              <li key={`${item.org}-${item.title}`} className="mb-10 ml-6">
                <Reveal direction="left" delay={i * 0.05}>
                  <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">
                      {item.title}{" "}
                      <span className="text-primary">@ {item.org}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  {item.points && (
                    <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-muted">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects" number="04">
          <Projects />
        </Section>

        {/* Certifications */}
        <Section id="certifications" title="Certifications" number="05">
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.05} direction="scale">
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-5">
                  <FaCircleCheck className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium">{cert.title}</p>
                    {cert.issuer && (
                      <p className="text-sm text-muted">{cert.issuer}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Get in touch" number="06">
          <Reveal>
            <Contact />
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {profile.name} — Designed with React
            &amp; Next.js
          </p>
        </div>
      </footer>

      <ScrollToTop />
    </>
  );
}
