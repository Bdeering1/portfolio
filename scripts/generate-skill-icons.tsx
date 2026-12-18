import { writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'

import SKILLS, { skillIconClass } from '@/data/skills'

const STYLESHEET_PATH = 'src/components/icons/skill-icons.css'
const ICON_SIZE = 24
const ICON_STRIDE = 32

const skills = SKILLS.flatMap(({ skills }) => skills)
const spriteWidth = skills.length * ICON_STRIDE - (ICON_STRIDE - ICON_SIZE)

const icons = skills.map(({ icon: Icon }, index) =>
  renderToStaticMarkup(<Icon x={index * ICON_STRIDE} title="" />),
)
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spriteWidth} ${ICON_SIZE}">${icons.join('')}</svg>`
const spriteUrl = `url("data:image/svg+xml,${sprite.replace(/"/g, "'").replace(/[%#<>]/g, encodeURIComponent)}")`

// One image for every icon keeps Chrome to a single SVG document; each class shifts the mask to its icon.
const percent = (value: number) => `${+(value * 100).toFixed(4)}%`
const iconRules = skills.map(
  ({ skill }, index) =>
    `.${skillIconClass(skill)}{mask-position:${percent((index * ICON_STRIDE) / (spriteWidth - ICON_SIZE))} 0}`,
)

const stylesheet = [
  `.skill-icon{background-color:currentColor;mask-image:${spriteUrl};mask-repeat:no-repeat;mask-size:${percent(spriteWidth / ICON_SIZE)} 100%;forced-color-adjust:none}`,
  ...iconRules,
].join('\n')

writeFileSync(STYLESHEET_PATH, `${stylesheet}\n`)
