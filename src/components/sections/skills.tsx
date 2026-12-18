import { preload } from 'react-dom'

import skillIcons from '@/components/icons/skill-icons.svg'
import SKILLS, { skillIconId } from '@/data/skills'

import { Tooltip } from '@/components/ui/tooltip'

export default function Skills() {
  preload(skillIcons.src, { as: 'image', type: 'image/svg+xml' })

  return (
    <div className="mb-16">
      <h2 className="mb-8 text-xl font-heading sm:text-2xl">Skills</h2>

      {SKILLS.map((item, id) => {
        return (
          <div key={id}>
            <h3 className="mb-4 text-lg font-heading sm:text-xl">
              {item.field}
            </h3>

            <div className="mb-10 flex flex-wrap gap-5">
              {item.skills.map((skill, id) => {
                return (
                  <Tooltip key={id} label={skill.skill}>
                    <svg className="h-8 w-8" viewBox="0 0 24 24" role="img">
                      <use href={`${skillIcons.src}#${skillIconId(skill.skill)}`} />
                    </svg>
                  </Tooltip>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
