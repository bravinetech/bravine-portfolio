import Navbar from "@/components/Navbar";
import {
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TwitterIcon,
} from "@/components/icons";
import {
  about,
  experience,
  profile,
  projects,
  skills,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex min-h-[calc(100vh-65px)] flex-col justify-center py-20">
          <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-muted sm:text-5xl">
            {profile.role}.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-card"
            >
              View my work
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5">
            <SocialLinks />
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About me" number="01">
          <div className="space-y-4 text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
            <p className="leading-relaxed">
              Based in <span className="text-foreground">{profile.location}</span>.
            </p>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Featured projects" number="02">
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <div className="flex items-center gap-3 text-muted">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="transition-colors hover:text-foreground"
                      >
                        <GitHubIcon className="h-5 w-5" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="transition-colors hover:text-foreground"
                      >
                        <ExternalLinkIcon className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-background px-3 py-1 font-mono text-xs text-accent"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills & tools" number="03">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="mb-4 font-mono text-sm text-accent">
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
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience" number="04">
          <ol className="relative border-l border-border">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="mb-10 ml-6">
                <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {job.role}{" "}
                    <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {job.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {job.description}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Get in touch" number="05">
          <div className="mx-auto max-w-xl text-center">
            <p className="leading-relaxed text-muted">
              I&apos;m currently open to new opportunities and collaborations.
              Whether you have a question or just want to say hi, my inbox is
              always open.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <MailIcon className="h-4 w-4" />
              Say hello
            </a>
            <div className="mt-10 flex items-center justify-center gap-5">
              <SocialLinks />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted">
          <p>
            Built with Next.js & Tailwind CSS — © {new Date().getFullYear()}{" "}
            {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}

function Section({
  id,
  title,
  number,
  children,
}: {
  id: string;
  title: string;
  number: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
        <span className="font-mono text-base text-accent">{number}.</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function SocialLinks() {
  return (
    <>
      <a
        href={profile.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="text-muted transition-colors hover:text-foreground"
      >
        <GitHubIcon className="h-6 w-6" />
      </a>
      <a
        href={profile.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="text-muted transition-colors hover:text-foreground"
      >
        <LinkedInIcon className="h-6 w-6" />
      </a>
      <a
        href={profile.socials.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter / X"
        className="text-muted transition-colors hover:text-foreground"
      >
        <TwitterIcon className="h-6 w-6" />
      </a>
      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
        className="text-muted transition-colors hover:text-foreground"
      >
        <MailIcon className="h-6 w-6" />
      </a>
    </>
  );
}
