import { ContactForm } from './contact-form'
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from './contact-info'
import { ArrowIcon, ChatIcon, MailIcon, UpIcon } from './icons'
import { LocalTime } from './local-time'
import { Logo } from './logo'
import { Reveal, SplitWords } from './reveal'

export function Contact() {
  return (
    <section id="contact" data-header="signal" data-sp="" aria-labelledby="contact-title" className="contact-open theme-signal relative px-4 py-20 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 id="contact-title" className="t-section">
              <SplitWords text="Un" />
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="rv-word" style={{ '--i': 1 } as React.CSSProperties}>
                  {'projet\u00A0?'}
                </span>
              </span>
              <br />
              <span className="font-serif text-[1.18em] font-normal tracking-normal text-accent">
                <SplitWords text="Mettons-le en mouvement." offset={2} />
              </span>
            </h2>
          </Reveal>
          {/* Deux voies directes : WhatsApp (la plus rapide) et l'e-mail */}
          <div className="mt-10 flex flex-col gap-3 md:mt-12">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-16 items-center gap-4 rounded-full bg-foreground py-2 pl-2 pr-6 text-background transition-transform duration-200 ease-out active:scale-[0.98] md:max-w-md md:hover:scale-[1.02]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ff4a1c] text-[#0d0c0b]">
                <ChatIcon className="size-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[16px] font-semibold">Écrire sur WhatsApp</span>
                <span className="text-[14px] tabular-nums opacity-75">{WHATSAPP_DISPLAY}</span>
              </span>
              <ArrowIcon className="ml-auto size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="group flex min-h-16 items-center gap-4 rounded-full border border-line py-2 pl-2 pr-6 transition-[transform,border-color] duration-200 ease-out active:scale-[0.98] md:max-w-md md:hover:border-foreground"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line">
                <MailIcon className="size-5" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[16px] font-semibold">Écrire un e-mail</span>
                <span className="truncate text-[14px] opacity-75">{EMAIL}</span>
              </span>
              <ArrowIcon className="ml-auto size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 text-[15px]">
            <div>
              <dt className="font-medium">Studio</dt>
              <dd className="mt-1 text-muted-foreground">
                Cotonou, Bénin
                <br />
                <span className="font-mono text-[14px]">
                  <LocalTime /> heure locale
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-medium">Langues</dt>
              <dd className="mt-1 text-muted-foreground">Français et anglais</dd>
            </div>
          </dl>
        </div>
        <div className="max-lg:border-t max-lg:border-line max-lg:pt-10 lg:col-span-6 lg:pt-4">
          <p className="mb-8 text-[17px] font-semibold lg:hidden">Ou décrivez votre projet ici.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export function Footer({ base = '' }: { base?: string }) {
  const LINKS: [string, string][] = [
    ['Studio', `${base}#studio`],
    ['Expertises', `${base}#expertises`],
    ['Réalisations', '/realisations'],
    ['Méthode', `${base}#methode`],
    ['FAQ', `${base}#faq`],
  ]
  return (
    <footer className="px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 md:px-8 md:pb-8 md:pt-10">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-6">
        <a href={base || '#top'} className="inline-flex min-h-11 items-center self-start" aria-label="NEXORA Studio, accueil">
          <Logo compact className="text-[1.25rem] md:text-[0.95rem]" />
        </a>
        <nav aria-label="Pied de page">
          <ul className="grid grid-cols-2 gap-x-6 text-[15px] text-foreground/80 md:flex md:flex-wrap md:text-[14px]">
            {LINKS.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="link-line inline-flex min-h-11 items-center">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="group inline-flex min-h-11 items-center gap-2 self-start text-[14px] text-foreground/80 max-md:hidden md:self-auto">
          Retour en haut
          <span className="grid size-9 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:text-accent">
            <UpIcon className="size-3.5" />
          </span>
        </a>
      </div>
      <div className="mt-8 flex flex-col gap-1 border-t border-line pt-6 text-[14px] text-muted-foreground md:mt-6 md:flex-row md:items-center md:gap-6 md:text-[13px]">
        <a href={`mailto:${EMAIL}`} className="link-line inline-flex min-h-11 items-center self-start md:min-h-0">{EMAIL}</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-line inline-flex min-h-11 items-center self-start tabular-nums md:min-h-0">
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
        <p className="mt-4 md:order-first md:mr-auto md:mt-0">© 2026 NEXORA Studio, Cotonou</p>
      </div>
    </footer>
  )
}
