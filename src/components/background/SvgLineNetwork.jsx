import { motion } from 'framer-motion'

const nodes = [
  { cx: 72, cy: 38, r: 1.2 },
  { cx: 82, cy: 38, r: 1.2 },
  { cx: 72, cy: 52, r: 1.2 },
  { cx: 82, cy: 52, r: 1.2 },
  { cx: 28, cy: 68, r: 1 },
  { cx: 38, cy: 74, r: 1 },
  { cx: 58, cy: 22, r: 0.9 },
]

const edges = [
  'M72 38 H82',
  'M72 52 H82',
  'M72 38 V52',
  'M82 38 V52',
  'M28 68 L38 74',
  'M58 22 L72 38',
  'M38 74 L72 52',
]

export default function SvgLineNetwork() {
  return (
    <motion.svg
      className="pointer-events-none absolute right-[8%] top-[18%] h-[280px] w-[320px] opacity-[0.05] md:right-[12%] md:top-[14%] md:h-[360px] md:w-[420px]"
      viewBox="0 0 100 100"
      fill="none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.05 }}
      transition={{ duration: 2, delay: 0.5 }}
      aria-hidden="true"
    >
      <rect
        x="64"
        y="30"
        width="22"
        height="28"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="0.2"
        fill="none"
      />

      {edges.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="0.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.4] }}
          transition={{
            pathLength: { duration: 3, delay: 0.8 + i * 0.2, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 8, delay: 2 + i * 0.3, repeat: Infinity, repeatType: 'reverse' },
          }}
        />
      ))}

      {nodes.map((node, i) => (
        <motion.circle
          key={`${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill="rgba(232,160,191,0.6)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [1, 1.35, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            scale: { duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
            opacity: { duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
          }}
        />
      ))}
    </motion.svg>
  )
}
