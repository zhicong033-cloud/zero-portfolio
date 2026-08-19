import Navbar from '@/sections/Navbar'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Education from '@/sections/Education'
import Experience from '@/sections/Experience'
import Writings from '@/sections/Writings'
import Contact from '@/sections/Contact'
import Footer from '@/sections/Footer'
import { useReveal } from '@/hooks/useReveal'

export default function Home() {
  useReveal()

  return (
    <div className="min-h-screen bg-[#FFFDF6] text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Writings />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
