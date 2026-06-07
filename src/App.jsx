import { motion } from 'framer-motion'
import { useState } from 'react'
import About from './components/About'
import BackToTop from './components/BackToTop'
import BackgroundSystem from './components/background/BackgroundSystem'
import SectionDivider from './components/background/SectionDivider'
import Contact from './components/Contact'
import CursorGlow from './components/CursorGlow'
import Experience from './components/Experience'
import Footer from './components/Footer'
import GithubStats from './components/GithubStats'
import Hero from './components/Hero'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollProgress from './components/ScrollProgress'
import Skills from './components/Skills'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const [loaded, setLoaded] = useState(() => sessionStorage.getItem('visited') === 'true')
  useLenis()

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-h-screen bg-bg-dark text-text-dark"
      >
        <BackgroundSystem />
        <CursorGlow />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg-dark"
        >
          Skip to main content
        </a>

        <div className="relative z-10">
          <ScrollProgress />
          <Navbar />

          <main id="main-content">
            <Hero />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Skills />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <Experience />
            <SectionDivider />
            <GithubStats />
            <SectionDivider />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
        </div>
      </motion.div>
    </>
  )
}
