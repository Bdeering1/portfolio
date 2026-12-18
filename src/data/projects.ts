const PROJECTS: {
  name: string
  description: string
  icon: string
  iconPosition?: string
  repoUrl: string
  liveLink: string
  downloads?: string
  stack: string[]
}[] = [
  {
    name: 'Golem',
    description:
      'Meta-harness orchestration layer for coding agents. Facilitates agent task scheduling and dynamic pipelines.',
    liveLink: '',
    icon: '/project-icons/golem.png',
    repoUrl: 'https://github.com/Bdeering1/golem',
    stack: ['Rust', 'Python'],
  },
  {
    name: 'Polykill',
    description:
      'Cross-platform utility to free disk space by removing unwanted dependencies and build artifacts.',

    liveLink: 'https://crates.io/crates/polykill',
    downloads: '30k+',
    icon: '/project-icons/approved-emblems.png',
    iconPosition: 'center',
    repoUrl: 'https://github.com/Bdeering1/polykill',
    stack: ['Rust'],
  },
  {
    name: 'Lemur',
    description: 'Interpreted programming language written in Go, with a hand-written lexer, parser, AST, and tree-walking interpreter.',
    liveLink: '',
    icon: '/project-icons/approved-emblems.png',
    // The Lemur emblem sits left of centre in the sheet's right third.
    iconPosition: '97%',
    repoUrl: 'https://github.com/Bdeering1/lemur-lang',
    stack: ['Go'],
  },
  {
    name: 'Mandelbrot',
    description: 'Renderer and viewer for the Mandelbrot set. Supports infinite zoom through arbitrary precision floating points. ',
    liveLink: '',
    icon: '/project-icons/mandelbrot.png',
    repoUrl: 'https://github.com/Bdeering1/mandelbrot',
    stack: ['C#', 'Blazor'],
  },
  {
    name: 'Lucida',
    description: 'UCI compliant chess engine developed from scratch using Typescript and Node.',
    liveLink: '',
    icon: '/project-icons/lucida.png',
    repoUrl: 'https://github.com/Bdeering1/lucida',
    stack: ['TypeScript', 'Node.js'],
  },
  {
    name: 'Visual Sorting',
    description: 'A visual demonstration of common sorting algorithms developed with React and Redux.',
    liveLink: 'https://bdeering1.github.io/visual-sorting/',
    icon: '/project-icons/visual-sorting.png',
    repoUrl: 'https://github.com/Bdeering1/visual-sorting',
    stack: ['React', 'Redux'],
  }
]

export default PROJECTS
