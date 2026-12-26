import FadeIn from './ui/FadeIn'
import ContactButton, { GhostButton } from './ui/Buttons'

const PHONE = '01068406221'
const PHONE_INTL = '+201068406221'
const EMAIL = 'apodxplas@gmail.com'

export default function Contact() {
  return (
    <section id="contact" className="w-full overflow-x-clip bg-[#0C0C0C] px-5 pb-16 pt-10 sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 border-t border-[#D7E2EA]/15 pt-16 text-center sm:gap-12">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black leading-none"
            style={{ fontSize: 'clamp(2.6rem, 11vw, 140px)' }}
          >
            تواصل
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={24}>
          <div className="flex flex-col items-center gap-2">
            <a
              href={`tel:${PHONE_INTL}`}
              dir="ltr"
              className="text-2xl font-medium tracking-wide text-[#D7E2EA] transition-opacity hover:opacity-70 sm:text-3xl md:text-4xl"
            >
              {PHONE}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="text-base font-light text-[#D7E2EA]/70 transition-opacity hover:opacity-100 sm:text-lg"
            >
              {EMAIL}
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={24}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <ContactButton href={`https://wa.me/${PHONE_INTL.replace('+', '')}`}>واتساب</ContactButton>
            <GhostButton href={`mailto:${EMAIL}`}>ابعت إيميل</GhostButton>
          </div>
        </FadeIn>

        <FadeIn delay={0.3} y={20}>
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/40">السي في</span>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#D7E2EA]/70">
              <a href="../cv.html" className="underline decoration-[#D7E2EA]/30 underline-offset-4 hover:text-[#D7E2EA]">
                السي في بالعربي
              </a>
              <a href="../cv-ats.html" className="underline decoration-[#D7E2EA]/30 underline-offset-4 hover:text-[#D7E2EA]">
                CV — English
              </a>
              <a href="../files/cv-ats-ar.pdf" className="underline decoration-[#D7E2EA]/30 underline-offset-4 hover:text-[#D7E2EA]">
                PDF عربي
              </a>
              <a href="../files/cv-ats-en.pdf" className="underline decoration-[#D7E2EA]/30 underline-offset-4 hover:text-[#D7E2EA]">
                PDF English
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4} y={16}>
          <p className="max-w-[520px] text-sm font-light leading-relaxed text-[#D7E2EA]/45">
            عبد الرحمن سليمان — مونتير فيديو ومحلل بيانات · طالب في كلية الزراعة، جامعة عين شمس
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
