import {
  type IconType,
  SiAmazonaws,
  SiC,
  SiCsharp,
  SiCss3,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiDotnet,
  SiElixir,
  SiFlask,
  SiGit,
  SiGnubash,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNeovim,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiRust,
  SiSass,
  SiStripe,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiWordpress,
} from '@icons-pack/react-simple-icons'

import { SiClaude } from '@/components/icons/claude'

export function skillIconClass(skill: string) {
  return `skill-icon-${skill.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

const SKILLS: { field: string; skills: { skill: string; icon: IconType; color?: string }[] }[] =
  [
    {
      field: 'Languages',
      skills: [
        { skill: 'python', icon: SiPython },
        { skill: 'javascript', icon: SiJavascript },
        { skill: 'typescript', icon: SiTypescript },
        { skill: 'rust', icon: SiRust },
        { skill: 'c', icon: SiC },
        { skill: 'c++', icon: SiCplusplus },
        { skill: 'csharp', icon: SiCsharp },
        { skill: 'go', icon: SiGo },
        { skill: 'php', icon: SiPhp },
        { skill: 'elixir', icon: SiElixir },
        { skill: 'html', icon: SiHtml5 },
        { skill: 'css', icon: SiCss3 },
      ],
    },
    {
      field: 'Frameworks & Databases',
      skills: [
        { skill: 'postgresql', icon: SiPostgresql },
        { skill: 'mongodb', icon: SiMongodb },
        { skill: '.NET', icon: SiDotnet },
        { skill: 'django', icon: SiDjango },
        { skill: 'flask', icon: SiFlask },
        { skill: 'nextjs', icon: SiNextdotjs },
        { skill: 'react', icon: SiReact },
        { skill: 'redux', icon: SiRedux },
        { skill: 'tailwind', icon: SiTailwindcss },
        { skill: 'sass', icon: SiSass },
      ],
    },
    {
      field: 'Other Tools',
      skills: [
        { skill: 'aws', icon: SiAmazonaws },
        { skill: 'terraform', icon: SiTerraform },
        { skill: 'docker', icon: SiDocker },
        { skill: 'nodejs', icon: SiNodedotjs },
        { skill: 'git', icon: SiGit },
        { skill: 'linux', icon: SiLinux },
        { skill: 'bash', icon: SiGnubash },
        { skill: 'stripe', icon: SiStripe },
        { skill: 'wordpress', icon: SiWordpress },
        { skill: 'claude code', icon: SiClaude },
        { skill: 'neovim', icon: SiNeovim },
      ],
    },
  ]

export default SKILLS
