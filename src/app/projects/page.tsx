import { ArrowUpRight, Download } from 'lucide-react'
import Image from 'next/image'

import PROJECTS from '@/data/projects'

const PROJECT_LINK_CLASS =
  'inline-flex min-h-8 items-center gap-1 text-sm font-semibold underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-base'

export default function Projects() {
  return (
    <div>
      <h1 className="font-heading mb-8 text-2xl sm:text-4xl">Projects</h1>
      <div className="grid grid-cols-1 gap-y-7 min-[601px]:gap-y-9">
        {PROJECTS.map((project) => {
          const liveLabel = project.liveLink.includes('crates.io')
            ? 'crates.io'
            : 'Try it'
          return (
            <article
              className="border-foreground/20 flex min-w-0 items-center gap-5 border-t pt-5 sm:gap-8"
              key={project.repoUrl}
            >
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <h2 className="font-heading text-xl sm:text-2xl">
                  {project.name}
                </h2>
                {project.downloads && (
                  <span
                    className="text-foreground/70 mt-1 inline-flex items-center gap-1 text-sm"
                    title="crates.io downloads"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    {project.downloads}
                    <span className="sr-only">crates.io downloads</span>
                  </span>
                )}
                <p className="mt-4 text-base text-pretty sm:text-lg">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  <a
                    className={PROJECT_LINK_CLASS}
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.name}`}
                  >
                    GitHub{' '}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  {project.liveLink && (
                    <a
                      className={PROJECT_LINK_CLASS}
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${liveLabel} for ${project.name}`}
                    >
                      {liveLabel}{' '}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              <Image
                className="size-20 shrink-0 translate-y-1 object-cover min-[601px]:translate-y-2 sm:size-28 dark:invert"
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
