import FadeIn from './ui/FadeIn'
import { services } from '../lib/data'

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-0 w-full overflow-x-clip rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black leading-none text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          الخدمات
        </h2>
      </FadeIn>

      <ul className="mx-auto max-w-5xl">
        {services.map((s, i) => (
          <li key={s.n}>
            <FadeIn delay={i * 0.1} y={30}>
              <div
                className="flex items-start gap-4 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
                style={{ borderTop: i === 0 ? '1px solid rgba(12,12,12,0.15)' : '1px solid rgba(12,12,12,0.15)' }}
              >
                <span
                  className="shrink-0 font-black leading-none text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(2rem, 8vw, 120px)' }}
                >
                  {s.n}
                </span>
                <div className="flex flex-col gap-2 pt-1 sm:gap-3">
                  <h3
                    className="font-medium text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
                  >
                    {s.name}
                  </h3>
                  <p
                    className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                    style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.25rem)' }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          </li>
        ))}
        <li style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }} />
      </ul>
    </section>
  )
}
