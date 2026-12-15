import { Download } from 'lucide-react'

import PROJECTS from '@/data/projects'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export default function Projects() {
  return (
    <div>
      <h1 className="font-heading mb-8 text-2xl sm:text-4xl">Projects</h1>

      <div className="flex flex-col gap-5">
        {PROJECTS.map((project, id) => {
          return (
            <div
              className="border-border shadow-shadow rounded-base bg-main border-2 p-4 sm:p-5"
              key={id}
            >
              <AspectRatio
                className="border-border shadow-shadow rounded-base -bottom-[2px]! border-2"
                ratio={71 / 26}
              >
                <img
                  className="rounded-img w-full"
                  src={`${project.previewImage}`}
                  alt={project.name}
                />
              </AspectRatio>

              <div className="text-main-foreground font-base mt-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-xl sm:text-2xl">
                    {project.name}
                  </h2>
                  {project.downloads && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <p className="font-heading flex items-center gap-1.5 text-lg">
                            <Download
                              className="size-5"
                              strokeWidth={2.5}
                              aria-hidden
                            />
                            {project.downloads}
                            <span className="sr-only">crates.io downloads</span>
                          </p>
                        </TooltipTrigger>
                        <TooltipContent>crates.io downloads</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                </div>

                <p className="mt-2">{project.description}</p>

                <div className="mt-8 grid grid-cols-2 gap-5">
                  {project.liveLink != '' ?
                  <a
                    className="border-border bg-secondary-background text-foreground shadow-shadow rounded-base font-base hover:translate-x-boxShadowX hover:translate-y-boxShadowY cursor-pointer border-2 px-4 py-2 text-center text-sm transition-all hover:shadow-none sm:text-base"
                    href={project.liveLink}
                    target="_blank"
                  >
                    Visit
                  </a>
                  :
                    <div/>
                  }
                  <a
                    className="border-border bg-secondary-background text-foreground shadow-shadow rounded-base font-base hover:translate-x-boxShadowX hover:translate-y-boxShadowY cursor-pointer border-2 px-4 py-2 text-center text-sm transition-all hover:shadow-none sm:text-base"
                    href={project.repoUrl}
                    target="_blank"
                  >
                    Github
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
