import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, MotionValue, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'
import FadeIn from './ui/FadeIn'
import { GhostButton } from './ui/Buttons'
import { asset, projects, Project } from '../lib/data'

function Card({
  p,
  i,
  total,
  progress,
  onPlay,
}: {
  p: Project
  i: number
  total: number
  progress: MotionValue<number>
  onPlay: (p: Project) => void
}) {
  const targetScale = 1 - (total - 1 - i) * 0.03
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])

  return (
    <div
      className="sticky flex h-[85vh] items-start justify-center"
      style={{ top: `calc(5.5rem + ${i * 28}px)` }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="w-full rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.4rem, 11vw, 120px)' }}
            >
              {p.n}
            </span>
            <div className="flex flex-col gap-1 pt-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D7E2EA]/60 sm:text-xs">
                {p.category} · {p.meta}
              </span>
              <h3
                className="font-medium leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.1vw, 1.9rem)' }}
              >
                {p.title}
              </h3>
            </div>
          </div>
          <div className="shrink-0">
            <GhostButton onClick={() => onPlay(p)}>
              <Play className="h-4 w-4" strokeWidth={2.5} />
              شاهد المقطع
            </GhostButton>
          </div>
        </div>

        <div
          className="mt-4 grid grid-cols-2 grid-rows-[190px_112px] gap-3 md:mt-6 sm:h-[clamp(250px,49vh,440px)] sm:grid-cols-[40%_60%] sm:grid-rows-1"
        >
          <div className="contents sm:flex sm:h-full sm:flex-col sm:gap-3">
            <div className="order-2 h-full overflow-hidden rounded-[24px] sm:order-none sm:h-[45%] sm:rounded-[40px] md:rounded-[48px]">
              <img src={asset(p.images[0])} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="order-3 h-full overflow-hidden rounded-[24px] sm:order-none sm:h-[55%] sm:rounded-[40px] md:rounded-[48px]">
              <img src={asset(p.images[1])} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => onPlay(p)}
            className="group relative order-1 col-span-2 h-full overflow-hidden rounded-[24px] sm:order-none sm:col-span-1 sm:rounded-[40px] md:rounded-[48px]"
            aria-label={`تشغيل ${p.title}`}
          >
            <img
              src={asset(p.images[2])}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-opacity duration-300 sm:bg-black/20 sm:opacity-0 sm:group-hover:opacity-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 sm:h-14 sm:w-14">
                <Play className="h-5 w-5 translate-x-[1px] text-[#0C0C0C] sm:h-6 sm:w-6" strokeWidth={2.5} />
              </span>
            </span>
          </button>
        </div>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })
  const [playing, setPlaying] = useState<Project | null>(null)

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 w-full overflow-x-clip rounded-t-[40px] bg-[#0C0C0C] pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:pt-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-10 text-center font-black leading-none sm:mb-14 md:mb-16"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          الأعمال
        </h2>
      </FadeIn>

      <div ref={container} className="relative px-4 sm:px-6 md:px-10">
        {projects.map((p, i) => (
          <Card
            key={p.n}
            p={p}
            i={i}
            total={projects.length}
            progress={scrollYProgress}
            onPlay={setPlaying}
          />
        ))}
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlaying(null)}
          >
            <motion.div
              className="relative w-full max-w-[420px]"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPlaying(null)}
                className="absolute -top-11 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
              <video
                src={asset(playing.video)}
                controls
                autoPlay
                playsInline
                className="w-full rounded-2xl bg-black"
              />
              <p className="mt-3 text-center text-sm text-[#D7E2EA]/70">{playing.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
