const PROJECTS: {
  name: string
  description: string
  previewImage: string
  repoUrl: string
  liveLink: string
  downloads?: string
}[] = [
  {
    name: 'Golem',
    description: 'Queue and chain coding agent sessions using a scriptable CLI.',
    liveLink: '',
    previewImage: 'golem.png',
    repoUrl: 'https://github.com/Bdeering1/golem',
  },
  {
    name: 'Polykill',
    description: 'Remove dependencies and build artifacts from unused local projects.',

    liveLink: 'https://crates.io/crates/polykill',
    downloads: '30k+',
    previewImage: '/polykill.png',
    repoUrl: 'https://github.com/Bdeering1/polykill',
  },
  {
    name: 'The Lemur Programming Language',
    description: 'Experimental programming language written in Go.',
    liveLink: '',
    previewImage: '/lemur-gh-v10.png',
    repoUrl: 'https://github.com/Bdeering1/lemur-lang',
  },
  {
    name: 'Mandelbrot',
    description: 'Compute and view the Mandelbrot set at any depth.',
    liveLink: '',
    previewImage: '/mandelbrot.png',
    repoUrl: 'https://github.com/Bdeering1/mandelbrot',
  },
  {
    name: 'Lucida',
    description: 'Learn from a didactic chess engine.',
    liveLink: '',
    previewImage: '/lucida.png',
    repoUrl: 'https://github.com/Bdeering1/lucida',
  },
  {
    name: 'Visual Sorting',
    description: 'Visualize and interact with common sorting algorithms.',
    liveLink: 'https://bdeering1.github.io/visual-sorting/',
    previewImage: '/visual-sorting.png',
    repoUrl: 'https://github.com/Bdeering1/visual-sorting',
  },
  {
    name: 'Console Menu',
    description: 'Create beautiful console menus in rust.',
    liveLink: 'https://crates.io/crates/console-menu',
    previewImage: '/console-menu.png',
    repoUrl: 'https://github.com/Bdeering1/console-menu',
  },
]

export default PROJECTS
