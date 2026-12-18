import type { ProjectIconName } from '@/components/icons/projects'

const PROJECTS: {
  name: string
  description: string
  icon: ProjectIconName
  repoUrl: string
  liveLink: string
  downloads?: string
}[] = [
  {
    name: 'Golem',
    description:
      'Meta-harness orchestration layer for coding agents. Facilitates agent task scheduling and dynamic pipelines.',
    liveLink: '',
    icon: 'golem',
    repoUrl: 'https://github.com/Bdeering1/golem',
  },
  {
    name: 'Polykill',
    description:
      'Cross-platform utility to free disk space by removing unwanted dependencies and build artifacts.',
    liveLink: 'https://crates.io/crates/polykill',
    downloads: '30k+',
    icon: 'polykill',
    repoUrl: 'https://github.com/Bdeering1/polykill',
  },
  {
    name: 'Lemur',
    description:
      'Interpreted programming language written in Go, with a hand-written lexer, parser, AST, and tree-walking interpreter.',
    liveLink: '',
    icon: 'lemur',
    repoUrl: 'https://github.com/Bdeering1/lemur-lang',
  },
  {
    name: 'Mandelbrot',
    description:
      'Renderer and viewer for the Mandelbrot set. Supports infinite zoom through arbitrary precision floating points.',
    liveLink: '',
    icon: 'mandelbrot',
    repoUrl: 'https://github.com/Bdeering1/mandelbrot',
  },
  {
    name: 'Lucida',
    description:
      'UCI compliant chess engine developed from scratch using Typescript and Node.',
    liveLink: '',
    icon: 'lucida',
    repoUrl: 'https://github.com/Bdeering1/lucida',
  },
  {
    name: 'Visual Sorting',
    description:
      'A visual demonstration of common sorting algorithms developed with React and Redux.',
    liveLink: 'https://bdeering1.github.io/visual-sorting/',
    icon: 'visual-sorting',
    repoUrl: 'https://github.com/Bdeering1/visual-sorting',
  },
]

export default PROJECTS
