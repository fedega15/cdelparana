import Image from 'next/image'
import RevealOnScroll from './RevealOnScroll'

const ABOUT_IMAGE = 'https://images.adsttc.com/media/images/69c6/777f/88b5/3c00/0134/1f40/large_jpg/_08A4642-Pano-Edit_copyright_manuel_sa.jpg?1774614427'

export default function About() {
  return (
    <section className="py-14 px-8 md:py-28 md:px-14" id="about">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div>
          <RevealOnScroll>
            <div className="w-9 h-px bg-warm mb-5" />
          </RevealOnScroll>
          <RevealOnScroll>
            <p className="text-[0.65rem] font-normal tracking-[0.28em] uppercase text-warm mb-3.5">
              URLO Arquitectura & Diseño
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.12}>
            <blockquote className="font-serif text-[clamp(1.6rem,2.5vw,2.5rem)] font-light italic leading-snug text-text mb-8">
              &ldquo;La arquitectura es un diálogo entre el habitar y el paisaje.&rdquo;
            </blockquote>
          </RevealOnScroll>
          <RevealOnScroll delay={0.24}>
            <p className="text-sm font-light leading-relaxed text-text-muted mb-5">
              Somos un estudio multidisciplinar de arquitectos, diseñadores de interiores y directores de obra. Cada proyecto nace de la escucha atenta del lugar, la luz y las personas que lo van a habitar.
            </p>
            <p className="text-sm font-light leading-relaxed text-text-muted">
              Fundado en 2016 por Martín Urlo en Rosario, trabajamos con materialidad honesta, proporciones cuidadas y una búsqueda constante de equilibrio entre lo funcional y lo sensible.
            </p>
          </RevealOnScroll>
        </div>
        <RevealOnScroll delay={0.12} className="relative order-first md:order-last">
          <div className="relative h-[400px] md:h-[560px]">
            <Image
              src={ABOUT_IMAGE}
              alt="URLO Estudio"
              fill
              className="object-cover"
              loading="lazy"
              sizes="50vw"
            />
          </div>
          <div className="absolute -bottom-6 left-8 bg-white border border-border py-4 px-6">
            <strong className="block font-serif text-lg font-normal text-text mb-0.5">Martín Urlo</strong>
            <span className="text-[0.7rem] font-light tracking-[0.06em] text-text-muted">
              Arquitecto · Fundador · urloarquitectura.com
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
