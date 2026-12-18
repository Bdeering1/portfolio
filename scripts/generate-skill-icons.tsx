import { readFileSync, writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'

import SKILLS, { skillIconClass } from '@/data/skills'

const STYLESHEET_PATH = 'src/components/icons/skill-icons.css'
const THEME_PATH = 'src/app/globals.css'
const ICON_SIZE = 24
const ICON_STRIDE = 32

const skills = SKILLS.flatMap(({ skills }) => skills)
const spriteWidth = skills.length * ICON_STRIDE - (ICON_STRIDE - ICON_SIZE)

function themeForeground(selector: string) {
  const theme = readFileSync(THEME_PATH, 'utf8')
  const match = theme.match(new RegExp(`${selector}\\s*{[^}]*--foreground:\\s*([^;]+);`))
  if (!match) throw new Error(`No --foreground for ${selector} in ${THEME_PATH}`)
  return match[1]
}

function spriteUrl(color: string) {
  const icons = skills.map(({ icon: Icon }, index) =>
    renderToStaticMarkup(<Icon x={index * ICON_STRIDE} color={color} title="" />),
  )
  const sprite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spriteWidth} ${ICON_SIZE}">${icons.join('')}</svg>`
  return `url("data:image/svg+xml,${sprite.replace(/"/g, "'").replace(/[%#<>]/g, encodeURIComponent)}")`
}

// One image per theme keeps Chrome to a single SVG document, and pre-coloured backgrounds avoid
// the per-icon GPU work that masks add to every theme toggle. Each class shifts to its icon.
const percent = (value: number) => `${+(value * 100).toFixed(4)}%`
const iconRules = skills.map(
  ({ skill }, index) =>
    `.${skillIconClass(skill)}{background-position:${percent((index * ICON_STRIDE) / (spriteWidth - ICON_SIZE))} 0}`,
)

const stylesheet = [
  `.skill-icon{background-image:${spriteUrl(themeForeground(':root'))};background-repeat:no-repeat;background-size:${percent(spriteWidth / ICON_SIZE)} 100%}`,
  `.dark .skill-icon{background-image:${spriteUrl(themeForeground('\\.dark'))}}`,
  ...iconRules,
].join('\n')

writeFileSync(STYLESHEET_PATH, `${stylesheet}\n`)
