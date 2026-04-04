import UrloLogo from './UrloLogo'

export default function Footer() {
  return (
    <footer className="bg-[#110F08] py-10 px-8 md:px-14 flex flex-col md:flex-row items-center justify-between gap-4">
      <UrloLogo color="#FFFFFF" width={90} className="opacity-30" />
      <p className="text-[0.72rem] font-light text-[rgba(255,255,255,0.35)]">
        © 2026 URLO · Arquitectura & Diseño · Rosario, Argentina
      </p>
      <ul className="flex gap-9 list-none">
        {[
          { href: 'https://instagram.com/urlo.arquitectura', label: 'Instagram' },
          { href: 'mailto:estudio@urloarquitectura.com', label: 'Email' },
          { href: 'https://api.whatsapp.com/send/?phone=543416120078', label: 'WhatsApp' },
        ].map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-[0.65rem] tracking-[0.14em] uppercase text-[rgba(255,255,255,0.35)] no-underline transition-colors duration-300 hover:text-[rgba(255,255,255,0.8)]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
