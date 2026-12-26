import FadeIn from './ui/FadeIn'
import AnimatedText from './ui/AnimatedText'
import ContactButton, { GhostButton } from './ui/Buttons'
import { aboutText, asset } from '../lib/data'

const corners = [
  { src: 'marquee/m02.webp', cls: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[92px] sm:w-[130px] md:w-[190px]', delay: 0.1, x: -80, rot: '-6deg' },
  { src: 'marquee/m14.webp', cls: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[80px] sm:w-[120px] md:w-[170px]', delay: 0.25, x: -80, rot: '5deg' },
  { src: 'marquee/m07.webp', cls: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[92px] sm:w-[130px] md:w-[190px]', delay: 0.15, x: 80, rot: '6deg' },
  { src: 'marquee/m19.webp', cls: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[86px] sm:w-[126px] md:w-[180px]', delay: 0.3, x: 80, rot: '-5deg' },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-clip px-5 py-20 sm:px-8 md:px-10"
    >
      {corners.map((c) => (
        <FadeIn
          key={c.src}
          delay={c.delay}
          x={c.x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute hidden sm:block ${c.cls}`}
        >
          <img
            src={asset(c.src)}
            alt=""
            loading="lazy"
            className="w-full rounded-2xl object-cover opacity-80 shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
            style={{ transform: `rotate(${c.rot})` }}
            draggable={false}
          />
        </FadeIn>
      ))}

      <div className="relative z-10 flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading text-center font-black leading-none"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            عني
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text={aboutText}
            className="max-w-[600px] text-center font-medium leading-loose text-[#D7E2EA]"
            fontSize="clamp(1rem, 2vw, 1.35rem)"
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <ContactButton href="#contact">تواصل معايا</ContactButton>
            <GhostButton href="../cv.html">السي في</GhostButton>
          </div>
        </div>
      </div>
    </section>
  )
}
