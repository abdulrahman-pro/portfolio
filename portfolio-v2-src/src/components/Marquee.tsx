import { useEffect, useRef, useState } from 'react'
import { asset } from '../lib/data'

const all = Array.from({ length: 21 }, (_, i) =>
  asset(`marquee/m${String(i + 1).padStart(2, '0')}.webp`)
)
const row1 = all.slice(0, 11)
const row2 = all.slice(11)
const triple = (arr: string[]) => [...arr, ...arr, ...arr]

function Row({ images, dir, offset }: { images: string[]; dir: 1 | -1; offset: number }) {
  const shift = dir === 1 ? offset - 200 : -(offset - 200)
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max gap-3"
        style={{ transform: `translateX(${shift}px)`, willChange: 'transform' }}
      >
        {triple(images).map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="h-[170px] w-[264px] shrink-0 overflow-hidden rounded-2xl bg-[#161616] sm:h-[210px] sm:w-[330px] md:h-[270px] md:w-[420px]"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - top + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className="w-full overflow-x-clip bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <Row images={row1} dir={1} offset={offset} />
        <Row images={row2} dir={-1} offset={offset} />
      </div>
    </section>
  )
}
