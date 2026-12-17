import { SiGithub, SiRust } from '@icons-pack/react-simple-icons'
import { Download, Globe } from 'lucide-react'
import Image from 'next/image'

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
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
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          className="focus-visible:outline-ring inline-flex size-8 items-center justify-center *:size-6 focus-visible:outline-2"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={accessibleName}
        >
          {icon}
        </a>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export default function Projects() {
  return (
    <div>
      <h1 className="font-heading mb-8 text-2xl sm:text-4xl">Projects</h1>
      <TooltipProvider>
        <div className="grid grid-cols-1 gap-y-7 min-[601px]:gap-y-9">
          {PROJECTS.map((project) => {
            const isCrate = project.liveLink.includes('crates.io')
            const liveLabel = isCrate ? 'crates.io' : 'Try it'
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
                  <div className="mt-3 -ml-1 flex items-center gap-4">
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
      </TooltipProvider>
    </div>
  )
}
