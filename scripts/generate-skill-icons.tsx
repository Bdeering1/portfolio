import { writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'

import SKILLS, { skillIconId } from '@/data/skills'

const SPRITE_PATH = 'src/components/icons/skill-icons.svg'

const icons = SKILLS.flatMap(({ skills }) => skills).map(({ skill, icon: Icon }) =>
  renderToStaticMarkup(<Icon id={skillIconId(skill)} title="" />),
)

// Next.js only gives an imported SVG a static URL when it has a width and height.
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">${icons.join('')}</svg>\n`

writeFileSync(SPRITE_PATH, sprite)
