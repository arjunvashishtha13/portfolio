import { AnimatePresence, motion, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiArrowTopRightOnSquare } from 'react-icons/hi2'
import { FaGithub } from 'react-icons/fa'
import { useCardPointer } from '../hooks/useCardPointer'
import MagneticCursor from './MagneticCursor'

const spring = { type: 'spring', stiffness: 200, damping: 30, mass: 0.6 }
const stagger = { staggerChildren: 0.06, delayChildren: 0.1 }

export default function ProjectCard({
  project,
  index,
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  isMobile,
}) {
  const cardRef = useRef(null)
  const [isActive, setIsActive] = useState(false)
  const { springX, springY, springNormX, springNormY, springVelocity, springAngle } =
    useCardPointer(cardRef, isActive && !isMobile)

  const rotateX = useTransform(springNormY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(springNormX, [-0.5, 0.5], [-5, 5])
  const parallaxX = useTransform(springNormX, [-0.5, 0.5], [-14, 14])
  const parallaxY = useTransform(springNormY, [-0.5, 0.5], [-10, 10])

  if (isMobile) {
    return (
      <article className="overflow-hidden rounded-2xl border border-text-dark/10">
        <div className={`h-56 bg-gradient-to-br ${project.gradient}`} />
        <div className="p-6">
          <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
          <p className="mt-3 text-sm text-text-dark/60">{project.description}</p>
        </div>
      </article>
    )
  }

  return (
    <motion.article
      layout={false}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      animate={{
        scale: isDimmed ? 0.97 : 1,
        opacity: isDimmed ? 0.5 : 1,
      }}
      style={{ zIndex: isHovered ? 30 : 1, willChange: 'transform, opacity' }}
      className="relative flex h-[85vh] items-center"
      onMouseEnter={() => {
        setIsActive(true)
        onHoverStart()
      }}
      onMouseLeave={() => {
        setIsActive(false)
        onHoverEnd()
      }}
    >
      <motion.div
        ref={cardRef}
        className="relative w-full cursor-none overflow-hidden rounded-3xl"
        style={{
          height: '70vh',
          perspective: 1200,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ height: isHovered ? '85vh' : '70vh' }}
        transition={spring}
      >
        {/* Accent glow — opacity only */}
        <motion.div
          className="pointer-events-none absolute -inset-6 rounded-[2rem]"
          animate={{ opacity: isHovered ? 0.5 : 0 }}
          transition={{ duration: 0.45 }}
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${project.accent}30 0%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Depth shadow layer — opacity fade, not animated box-shadow */}
        <motion.div
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-black/40"
          animate={{ opacity: isHovered ? 1 : 0.3 }}
          transition={{ duration: 0.4 }}
          style={{ filter: 'blur(24px)', transform: 'translateZ(-1px)' }}
          aria-hidden="true"
        />

        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
            style={{ x: parallaxX, y: parallaxY }}
            animate={{ scale: isHovered ? 1.15 : 1 }}
            transition={spring}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 35% 25%, ${project.accent}40 0%, transparent 60%)`,
              }}
              aria-hidden="true"
            />
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-0 rounded-3xl bg-black/20"
          animate={{ backgroundColor: isHovered ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.2)' }}
          transition={{ duration: 0.45 }}
          aria-hidden="true"
        />

        <motion.div
          className="absolute inset-0 rounded-3xl"
          animate={{
            boxShadow: isHovered
              ? `inset 0 0 0 1px ${project.accent}35`
              : 'inset 0 0 0 1px rgba(255,255,255,0.06)',
          }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
        />

        <motion.div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl p-8 md:p-12"
          animate={{
            justifyContent: isHovered ? 'center' : 'flex-end',
            alignItems: isHovered ? 'center' : 'flex-start',
          }}
          transition={spring}
        >
          <motion.span
            className="absolute top-8 left-8 text-xs tracking-[0.25em] text-white/45 md:top-12 md:left-12"
            animate={{ opacity: isHovered ? 0.25 : 0.65 }}
          >
            0{project.id}
          </motion.span>

          <motion.div
            className="relative z-10 w-full"
            animate={{ textAlign: isHovered ? 'center' : 'left' }}
            transition={spring}
          >
            <motion.h3
              className="font-display text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl"
              animate={{ scale: isHovered ? 1.04 : 1, y: isHovered ? -10 : 0 }}
              transition={spring}
            >
              {project.title}
            </motion.h3>

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: stagger } }}
                  className="mx-auto mt-6 max-w-2xl"
                >
                  <motion.p
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      visible: { opacity: 1, y: 0, transition: spring },
                    }}
                    className="text-base leading-relaxed text-white/75 md:text-lg"
                  >
                    {project.description}
                  </motion.p>

                  <motion.div
                    className="mt-6 flex flex-wrap justify-center gap-2"
                    variants={{ hidden: {}, visible: { transition: stagger } }}
                  >
                    {project.tech.map((tech, i) => (
                      <motion.span
                        key={tech}
                        variants={{
                          hidden: { opacity: 0, y: 18 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { ...spring, delay: i * 0.04 },
                          },
                        }}
                        className="rounded-full border border-white/18 bg-white/8 px-4 py-1.5 text-xs text-white/85"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: { opacity: 1, y: 0, transition: spring },
                    }}
                    className="mt-8 flex flex-wrap justify-center gap-4"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                    >
                      <FaGithub className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg-dark"
                    >
                      Live Demo
                      <HiArrowTopRightOnSquare className="h-4 w-4" />
                    </a>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <MagneticCursor
          visible={isHovered}
          springX={springX}
          springY={springY}
          springVelocity={springVelocity}
          springAngle={springAngle}
        />
      </motion.div>
    </motion.article>
  )
}
