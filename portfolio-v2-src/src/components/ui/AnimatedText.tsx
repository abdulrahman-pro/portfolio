import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

/**
 * Scroll-driven reveal. The English spec splits the paragraph into characters,
 * but Arabic letters join contextually: splitting them renders isolated forms and
 * breaks the word. So the reveal runs word by word instead, which keeps the
 * shaping intact and reads the same way as the text assembles.
 */
function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}
      <span className="inline-block w-[0.28em]" />
    </motion.span>
  )
}

export default function AnimatedText({
  text,
  className,
  fontSize,
}: {
  text: string
  className?: string
  fontSize?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })
  const words = text.split(/\s+/).filter(Boolean)

  return (
    <p ref={ref} className={className} style={fontSize ? { fontSize } : undefined}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={`${w}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {w}
          </Word>
        )
      })}
    </p>
  )
}
