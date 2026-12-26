import FadeIn from './ui/FadeIn'
import Magnet from './ui/Magnet'
import ContactButton from './ui/Buttons'
import { asset } from '../lib/data'

const nav = [
  { label: 'عني', href: '#about' },
  { label: 'الخدمات', href: '#services' },
  { label: 'الأعمال', href: '#projects' },
  { label: 'تواصل', href: '#contact' },
]

export default function Hero() {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[560px] w-full flex-col overflow-x-clip">
      <FadeIn delay={0} y={-20} className="relative z-20 w-full">
        <nav className="flex items-center justify-between gap-3 px-5 pt-5 md:px-10 md:pt-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="موقع الفنان">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[12px] bg-[#F7F4EB] ring-1 ring-white/10 md:h-14 md:w-14 md:rounded-[16px]">
              <img
                src={asset('logo.webp')}
                alt="موقع الفنان"
                className="h-full w-full object-contain"
                width={512}
                height={512}
              />
            </span>
            <span className="hidden text-sm font-medium text-[#D7E2EA] sm:block md:text-base">
              موقع الفنان
            </span>
          </a>

          <div className="flex flex-1 items-center justify-between gap-2 sm:gap-6 md:gap-10">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-wide text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-base md:text-lg lg:text-[1.35rem]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </FadeIn>

      <FadeIn delay={0.15} y={40} className="relative z-0 w-full">
        <div className="mt-6 w-full overflow-hidden px-2 sm:mt-4 md:mt-1">
          <h1 className="hero-heading hero-title w-full whitespace-nowrap text-center font-black">
            عبد الرحمن سليمان
          </h1>
        </div>
      </FadeIn>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center sm:items-end">
        <FadeIn delay={0.6} y={30} className="flex items-end justify-center">
          <Magnet padding={150} strength={3}>
            <img
              src={asset('portrait.png')}
              alt="عبد الرحمن سليمان"
              width={344}
              height={1078}
              className="portrait-img pointer-events-none select-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light leading-snug text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.78rem, 1.4vw, 1.5rem)' }}
          >
            مونتير فيديو ومحلل بيانات — من فويس العميل للفيديو النهائي
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact">تواصل معايا</ContactButton>
        </FadeIn>
      </div>
    </section>
  )
}
