const PROJECTS: {
  name: string
  description: string
  icon: string
  iconPosition?: string
  repoUrl: string
  liveLink: string
  downloads?: string
}[] = [
  {
    name: 'Golem',
    description:
      'Queue and chain coding agent sessions using a scriptable CLI.',
    liveLink: '',
    icon: '/project-icons/golem.png',
    repoUrl: 'https://github.com/Bdeering1/golem',
  },
  {
    name: 'Polykill',
    description:
      'Remove dependencies and build artifacts from unused local projects.',

    liveLink: 'https://crates.io/crates/polykill',
    downloads: '30k+',
    icon: '/project-icons/approved-emblems.png',
    iconPosition: 'center',
    repoUrl: 'https://github.com/Bdeering1/polykill',
  },
  {
    name: 'Lemur',
    description: 'Experimental programming language written in Go.',
    liveLink: '',
    icon: '/project-icons/approved-emblems.png',
    // The Lemur emblem sits left of centre in the sheet's right third.
    iconPosition: '97%',
    repoUrl: 'https://github.com/Bdeering1/lemur-lang',
  },
  {
    name: 'Mandelbrot',
    description: 'Compute and view the Mandelbrot set at any depth.',
    liveLink: '',
    icon: '/project-icons/mandelbrot.png',
    repoUrl: 'https://github.com/Bdeering1/mandelbrot',
  },
  {
    name: 'Lucida',
    description: 'Learn from a didactic chess engine.',
    liveLink: '',
    icon: '/project-icons/lucida.png',
    repoUrl: 'https://github.com/Bdeering1/lucida',
  },
  {
    name: 'Visual Sorting',
    description: 'Visualize and interact with common sorting algorithms.',
    liveLink: 'https://bdeering1.github.io/visual-sorting/',
    icon: '/project-icons/visual-sorting.png',
    repoUrl: 'https://github.com/Bdeering1/visual-sorting',
  },
  {
    name: 'Console Menu',
    description: 'Create beautiful console menus in rust.',
    liveLink: 'https://crates.io/crates/console-menu',
    icon: '/project-icons/console-menu.png',
    repoUrl: 'https://github.com/Bdeering1/console-menu',
  },
]

export default PROJECTS
