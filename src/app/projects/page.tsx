import { ArrowUpRight, Download } from 'lucide-react'
import Image from 'next/image'

import PROJECTS from '@/data/projects'

const PROJECT_LINK_CLASS =
  'inline-flex min-h-8 items-center gap-1 text-xs font-semibold underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'

export default function Projects() {
  return (
    <div>
      <h1 className="font-heading mb-8 text-2xl sm:text-4xl">Projects</h1>
      <div className="grid grid-cols-1 gap-x-8 gap-y-7 min-[601px]:grid-cols-2 min-[601px]:gap-y-9">
        {PROJECTS.map((project) => {
          const liveLabel = project.liveLink.includes('crates.io')
            ? 'crates.io'
            : 'Try it'
          return (
            <article
              className="border-foreground/20 flex min-w-0 flex-col border-t pt-5"
              key={project.repoUrl}
            >
              <div className="flex min-h-16 items-start justify-between gap-4">
                <div className="pt-2.5">
                  <h2 className="font-heading text-[21px] leading-tight tracking-[-0.025em]">
                    {project.name}
                  </h2>
                  {project.downloads && (
                    <span
                      className="text-foreground/70 mt-1 inline-flex items-center gap-1 text-[11px]"
                      title="crates.io downloads"
                    >
                      <Download className="size-3" aria-hidden="true" />
                      {project.downloads}
                      <span className="sr-only">crates.io downloads</span>
                    </span>
                  )}
                </div>
                <Image
                  className="size-16 shrink-0 object-cover dark:invert"
                  src={project.icon}
                  style={{ objectPosition: project.iconPosition }}
                  width={project.iconPosition ? 192 : 64}
                  height={64}
                  sizes={project.iconPosition ? '192px' : '64px'}
                  alt=""
                />
              </div>
              <p className="mt-4 flex-1 text-sm leading-[1.75]">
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
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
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
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
