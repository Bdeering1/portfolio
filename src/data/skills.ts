import {
  type IconType,
  SiAwsamplify,
  SiC,
  SiCsharp,
  SiCss3,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiDotnet,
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

const SKILLS: { field: string; skills: { skill: string; icon: IconType; color?: string }[] }[] =
  [
    {
      field: 'Frontend',
      skills: [
        { skill: 'javascript', icon: SiJavascript },
        { skill: 'typescript', icon: SiTypescript },
        { skill: 'react', icon: SiReact },
        { skill: 'redux', icon: SiRedux },
        { skill: 'html', icon: SiHtml5 },
        { skill: 'css', icon: SiCss3 },
        { skill: 'sass', icon: SiSass },
        { skill: 'tailwind', icon: SiTailwindcss },
        { skill: 'nextjs', icon: SiNextdotjs },
        { skill: 'wordpress', icon: SiWordpress },
      ],
    },
    {
      field: 'Backend',
      skills: [
        { skill: 'python', icon: SiPython },
        { skill: 'nodejs', icon: SiNodedotjs },
        { skill: 'rust', icon: SiRust },
        { skill: 'go', icon: SiGo },
        { skill: 'c', icon: SiC },
        { skill: 'c++', icon: SiCplusplus },
        { skill: 'csharp', icon: SiCsharp },
        { skill: '.NET', icon: SiDotnet },
        { skill: 'django', icon: SiDjango },
        { skill: 'flask', icon: SiFlask },
        { skill: 'mongodb', icon: SiMongodb },
        { skill: 'postgresql', icon: SiPostgresql },
        { skill: 'docker', icon: SiDocker },
        { skill: 'terraform', icon: SiTerraform },
      ],
    },
    {
      field: 'Other Tools',
      skills: [
        { skill: 'bash', icon: SiGnubash },
        { skill: 'linux', icon: SiLinux },
        { skill: 'git', icon: SiGit },
        { skill: 'neovim', icon: SiNeovim },
        { skill: 'stripe', icon: SiStripe},
        { skill: 'aws amplify', icon: SiAwsamplify },
      ]
    }
  ]

export default SKILLS
