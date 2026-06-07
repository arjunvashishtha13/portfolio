import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

import { useEffect, useState } from 'react'

import { HiArrowDown } from 'react-icons/hi2'

import HeroBackground from './background/HeroBackground'

import WelcomeModal from './WelcomeModal'



const containerVariants = {

  hidden: { opacity: 0 },

  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } },

}



const itemVariants = {

  hidden: { opacity: 0, y: 40 },

  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },

}



export default function Hero() {

  const [welcomeOpen, setWelcomeOpen] = useState(false)

  const mouseX = useMotionValue(0)

  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })

  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const gradientX = useTransform(springX, [-0.5, 0.5], [-30, 30])

  const gradientY = useTransform(springY, [-0.5, 0.5], [-30, 30])

  const gradientX2 = useTransform(springX, (v) => -v * 20)

  const gradientY2 = useTransform(springY, (v) => -v * 20)



  useEffect(() => {

    const handleMove = (e) => {

      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2)

      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2)

    }

    window.addEventListener('mousemove', handleMove, { passive: true })

    return () => window.removeEventListener('mousemove', handleMove)

  }, [mouseX, mouseY])



  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })



  return (

    <>

      <section id="hero" className="relative flex min-h-screen items-center overflow-hidden section-padding" aria-label="Hero">

        <HeroBackground />

        <motion.div

          className="pointer-events-none absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full opacity-15 blur-[120px]"

          style={{ background: 'radial-gradient(circle, #E8A0BF 0%, #F5D0DD 40%, transparent 70%)', x: gradientX, y: gradientY }}

          aria-hidden="true"

        />

        <motion.div

          className="pointer-events-none absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full opacity-12 blur-[100px]"

          style={{ background: 'radial-gradient(circle, #F5D0DD 0%, #E8A0BF 30%, transparent 70%)', x: gradientX2, y: gradientY2 }}

          aria-hidden="true"

        />



        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-10 mx-auto w-full max-w-7xl pt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left side - Content */}
            <div>
              <motion.p variants={itemVariants} className="mb-6 text-sm font-medium tracking-[0.3em] text-accent uppercase">
                Full Stack Developer
              </motion.p>

              <div className="overflow-hidden">
                <motion.h1 variants={itemVariants} className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] font-semibold tracking-tight">
                  ARJUN
                </motion.h1>

                <motion.h1 variants={itemVariants} className="font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.9] font-semibold tracking-tight text-gradient">
                  VASHISHTHA
                </motion.h1>
              </div>

              <motion.p variants={itemVariants} className="mt-6 md:mt-8 max-w-xl text-base md:text-lg leading-relaxed text-text-dark/60 md:text-xl">
                Building scalable and beautiful web experiences using React, Node.js and MongoDB.
              </motion.p>

              <motion.div variants={itemVariants} className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 md:gap-4">
                <motion.button whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => scrollTo('#projects')}
                  className="rounded-full bg-accent px-6 md:px-8 py-3 md:py-4 text-xs md:text-sm font-semibold tracking-wide text-bg-dark hover:shadow-lg hover:shadow-accent/30">
                  View Projects
                </motion.button>

                <motion.button whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => scrollTo('#contact')}
                  className="rounded-full border border-text-dark/15 px-6 md:px-8 py-3 md:py-4 text-xs md:text-sm font-semibold tracking-wide transition-colors hover:border-accent hover:text-accent">
                  Contact Me
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setWelcomeOpen(true)}
                  className="rounded-full border border-accent/30 bg-accent/10 px-5 md:px-6 py-3 md:py-4 text-xs md:text-sm font-semibold tracking-wide text-accent transition-colors hover:bg-accent/20"
                  aria-haspopup="dialog"
                >
                  👋 Say Hi
                </motion.button>
              </motion.div>
            </div>

            {/* Right side - Profile Image */}
            <motion.div
              variants={itemVariants}
              className="hidden md:flex justify-center items-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.4 }}
                className="relative w-full max-w-xs md:max-w-sm"
              >
                {/* Animated border/glow */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'radial-gradient(circle, rgba(232,160,191,0.3) 0%, transparent 70%)',
                  }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Floating animation */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* Image frame */}
                  <div className="relative overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-accent/10 to-purple-500/10 p-2 shadow-2xl shadow-accent/20 backdrop-blur-lg">
                    <img
                      src="/profile.png"
                      alt="Arjun Vashishtha"
                      className="h-full w-full rounded-2xl object-cover"
                    />

                    {/* Shine overlay */}
                    <motion.div
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      animate={{ x: ['20%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                    />
                  </div>
                </motion.div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-8 -right-8 h-24 md:h-32 w-24 md:w-32 rounded-full bg-accent/20 blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute -bottom-8 -left-8 h-24 md:h-32 w-24 md:w-32 rounded-full bg-purple-500/20 blur-3xl"
                  animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>



        <motion.button

          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}

          onClick={() => scrollTo('#about')}

          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-text-dark/40 transition-colors hover:text-accent"

          aria-label="Scroll to about section"

        >

          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>

          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>

            <HiArrowDown className="h-5 w-5" />

          </motion.div>

        </motion.button>

      </section>



      <WelcomeModal isOpen={welcomeOpen} onClose={() => setWelcomeOpen(false)} />

    </>

  )

}


