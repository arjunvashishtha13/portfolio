import { motion, useMotionTemplate, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { projects } from '../data/projects'
import { useIsMobileInteraction } from '../hooks/useIsMobileInteraction'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null)
  const isMobile = useIsMobileInteraction()
  const isAnyHovered = hoveredId !== null && !isMobile
  const backdropBlur = useSpring(0, { stiffness: 120, damping: 24 })

  useEffect(() => {
    backdropBlur.set(isAnyHovered ? 4 : 0)
  }, [isAnyHovered, backdropBlur])

  const backdropFilter = useMotionTemplate`blur(${backdropBlur}px)`

  return (
    <section id="projects" className="section-spacing section-padding" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-medium tracking-[0.3em] text-accent uppercase">Featured Work</p>
        <h2
          id="projects-heading"
          className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-tight"
        >
          Selected <span className="text-gradient">Projects</span>
        </h2>

        <div className="relative mt-16" style={{ isolation: 'isolate' }}>
          <motion.div
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10"
            style={{ backdropFilter }}
            aria-hidden="true"
          />

          <motion.div
            className="pointer-events-none absolute inset-0 -z-10"
            animate={{ opacity: isAnyHovered ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            aria-hidden="true"
          >
            <div
              className="absolute top-1/2 left-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
              style={{
                background: 'radial-gradient(circle, #E8A0BF30 0%, transparent 70%)',
              }}
            />
          </motion.div>

          <div className="flex flex-col gap-10 lg:gap-14">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isMobile={isMobile}
                isHovered={hoveredId === project.id}
                isDimmed={isAnyHovered && hoveredId !== project.id}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
