import Certifications from '@/components/sections/certifications'
import Experience from '@/components/sections/experience'
import Skills from '@/components/sections/skills'

export default function About() {
  return (
    <div className="font-base">
      <h1 className="mb-8 text-2xl font-heading sm:text-4xl">About</h1>

      <div className="mb-10 text-base sm:text-lg">
        <p>
          I'm a CS graduate with hands-on experience in Python, Javascript, Rust, and other languages. I like creating developer tools, deploying applications, and working with Linux.
        </p>
      </div>

      <Skills />
      <Experience />
      <Certifications />
    </div>
  )
}
