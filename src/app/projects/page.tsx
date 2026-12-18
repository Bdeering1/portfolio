import { SiGithub, SiRust } from '@icons-pack/react-simple-icons'
import { Download, Globe } from 'lucide-react'
import Image from 'next/image'

import PROJECTS from '@/data/projects'

function ProjectLink({
  href,
  label,
  accessibleName,
  icon,
}: {
  href: string
  label: string
  accessibleName: string
  icon: React.ReactNode
}) {
  return (
    <a
      className="rounded-base text-foreground/75 decoration-foreground/30 hover:text-foreground hover:decoration-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 text-sm underline underline-offset-4 transition-colors duration-200 ease-out *:size-4 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none sm:text-base"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleName}
    >
      {icon}
      {label}
    </a>
  )
}

export default function Projects() {
  return (
    <div>
      <h1 className="font-heading mb-8 text-2xl sm:text-4xl">Projects</h1>
      <div className="grid grid-cols-1 gap-y-12 min-[601px]:gap-y-14">
        {PROJECTS.map((project) => {
          const isCrate = project.liveLink.includes('crates.io')
          const liveLabel = isCrate ? 'crates.io' : 'Try it'
          return (
            <article
              className="flex min-w-0 items-center gap-5 sm:gap-8"
              key={project.repoUrl}
            >
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <div className="flex items-baseline gap-3">
                  <h2 className="font-heading text-xl sm:text-2xl">
                    {project.name}
                  </h2>
                  {project.downloads && (
                    <span
                      className="text-foreground/70 text-sm"
                      title="crates.io downloads"
                    >
                      <Download
                        className="mr-1 inline size-3.5 align-[-0.125em]"
                        aria-hidden="true"
                      />
                      {project.downloads}
                      <span className="sr-only">crates.io downloads</span>
                    </span>
                  )}
                </div>
                <p className="text-foreground/60 mt-1 text-sm">
                  {project.stack.join(' · ')}
                </p>
                <p className="mt-4 text-base text-pretty sm:text-lg">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  <ProjectLink
                    href={project.repoUrl}
                    label="GitHub"
                    accessibleName={`GitHub repository for ${project.name}`}
                    icon={<SiGithub title="" />}
                  />
                  {project.liveLink && (
                    <ProjectLink
                      href={project.liveLink}
                      label={liveLabel}
                      accessibleName={`${liveLabel} for ${project.name}`}
                      icon={isCrate ? <SiRust title="" /> : <Globe />}
                    />
                  )}
                </div>
              </div>
              <Image
                className="size-20 shrink-0 object-cover sm:size-28 dark:invert-90"
                src={project.icon}
                style={{ objectPosition: project.iconPosition }}
                width={project.iconPosition ? 336 : 112}
                height={112}
                sizes={
                  project.iconPosition
                    ? '(min-width: 640px) 336px, 240px'
                    : '(min-width: 640px) 112px, 80px'
                }
                alt=""
              />
            </article>
          )
        })}
      </div>
    </div>
  )
}
