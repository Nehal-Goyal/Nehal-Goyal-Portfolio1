import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Camera,
  Download,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import {
  aboutData,
  beyondCodeData,
  certificationsData,
  contactData,
  experienceData,
  heroData,
  photographyData,
  projectsData,
  siteConfig,
  skillsData,
  socialLinks,
} from "@/data";

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section
          aria-label="Introduction"
          className="hero-glow border-b border-border/60"
        >
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <p className="mb-3 text-sm font-medium tracking-wide text-accent">
              {heroData.role}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {heroData.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {heroData.intro}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent-hover"
              >
                {heroData.ctaPrimary}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-surface-elevated"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                {heroData.ctaSecondary}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                {heroData.ctaTertiary}
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 p-2.5 text-muted transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 p-2.5 text-muted transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/70 p-2.5 text-muted transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. About Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading id="about-heading" title={aboutData.heading} />

          <div className="space-y-4 text-base leading-relaxed text-muted">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-3xl">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {aboutData.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-surface px-4 py-3.5"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Skills Section */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-t border-border/60 bg-surface/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="skills-heading"
              title={skillsData.heading}
              subtitle={skillsData.subheading}
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillsData.groups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    {group.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Currently Learning Group */}
            <div className="mt-6 rounded-2xl border border-accent/35 bg-surface p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {skillsData.currentlyLearning.title}
                </h3>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skillsData.currentlyLearning.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Experience Section */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-t border-border/60"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="experience-heading"
              title={experienceData.heading}
              subtitle={experienceData.subheading}
            />

            <ol className="relative space-y-8 border-l border-border pl-6">
              {experienceData.items.map((item) => (
                <li key={`${item.role}-${item.organization}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
                  />
                  <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-accent">
                          {item.organization}
                        </p>
                      </div>
                      <div className="text-xs font-medium text-muted sm:text-sm">
                        <span>{item.period}</span>
                        {item.mode && (
                          <span className="ml-2 rounded border border-border bg-background px-2 py-0.5 text-xs">
                            {item.mode}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Projects Section */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="border-t border-border/60 bg-surface/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="projects-heading"
              title={projectsData.heading}
              subtitle={projectsData.subheading}
            />

            <div className="grid gap-6 md:grid-cols-2">
              {projectsData.items.map((project) => (
                <article
                  key={project.title}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    project.featured
                      ? "border-accent/40 bg-surface"
                      : "border-dashed border-border bg-surface/60"
                  }`}
                >
                  <div>
                    {project.badge && (
                      <span className="mb-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                        {project.badge}
                      </span>
                    )}
                    <h3 className="text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <ul className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.linkHref && (
                      <a
                        href={project.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                      >
                        {project.linkLabel ?? "View project"}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Certifications Section */}
        <section
          id="certifications"
          aria-labelledby="certifications-heading"
          className="border-t border-border/60"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="certifications-heading"
              title={certificationsData.heading}
              subtitle={certificationsData.subheading}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {certificationsData.items.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                    <Award
                      className="h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      View credential
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Beyond Code Section */}
        <section
          id="beyond-code"
          aria-labelledby="beyond-code-heading"
          className="border-t border-border/60 bg-surface/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="beyond-code-heading"
              title={beyondCodeData.heading}
              subtitle={beyondCodeData.subheading}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {beyondCodeData.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <Users
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-accent">
                    {item.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Photography Section */}
        <section
          id="photography"
          aria-labelledby="photography-heading"
          className="border-t border-border/60"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="photography-heading"
                  className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  {photographyData.heading}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
                  {photographyData.caption}
                </p>
              </div>
              <Camera
                className="mt-1 hidden h-6 w-6 shrink-0 text-accent sm:block"
                aria-hidden="true"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photographyData.photos.map((photo) => (
                <figure
                  key={photo.src}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs font-medium text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Contact Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-border/60 bg-surface/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeading
              id="contact-heading"
              title={contactData.heading}
              subtitle={contactData.message}
            />

            <div className="grid gap-8 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-2">
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    Email me directly
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center gap-3">
                    <LinkedinIcon className="h-4 w-4 text-accent" />
                    LinkedIn
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center gap-3">
                    <GithubIcon className="h-4 w-4 text-accent" />
                    GitHub
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="lg:col-span-3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-center text-sm text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>{siteConfig.footerText}</p>
          <p className="text-xs">© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </footer>
    </div>
  );
}
