import React from 'react'

const gradient =
  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)'

export default function ContactButton({
  children = 'تواصل معايا',
  href,
  onClick,
  className = '',
}: {
  children?: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
}) {
  const cls =
    'inline-flex items-center justify-center rounded-full text-white font-medium tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] ' +
    className
  const style: React.CSSProperties = {
    background: gradient,
    boxShadow: '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',
    outline: '2px solid #fff',
    outlineOffset: '-3px',
  }
  if (href) {
    return (
      <a href={href} className={cls} style={style}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} style={style}>
      {children}
    </button>
  )
}

export function GhostButton({
  children,
  onClick,
  href,
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
}) {
  const cls =
    'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 ' +
    className
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
