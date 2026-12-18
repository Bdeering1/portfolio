import { Tooltip } from '@/components/ui/tooltip'
import {
  IconType,
  SiGithub,
  SiLinkedin,
  SiRust,
} from '@icons-pack/react-simple-icons'

export default function Links() {
  const links: { icon: IconType; name: string, href: string }[] = [
    {
      icon: SiGithub,
      name: 'github',
      href: 'https://github.com/Bdeering1',
    },
    {
      icon: SiLinkedin,
      name: 'linkedin',
      href: 'https://www.linkedin.com/in/bryn-deering/',
    },
    {
      icon: SiRust,
      name: 'crates.io',
      href: 'https://crates.io/users/Bdeering1',
    },
  ]

  return (
    <div className="mr-auto mt-20 flex w-full flex-wrap items-center gap-10">
      {links.map((link, id) => {
        return (
          <Tooltip key={id} label={link.name}>
            <a target="_blank" href={link.href}>
              <link.icon title="" />
            </a>
          </Tooltip>
        )
      })}
    </div>
  )
}
