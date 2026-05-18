'use client'

import {
  Clock3,
  Heart,
  Moon,
  Target,
  UsersRound,
  Wind,
} from 'lucide-react'
import RapportFAQFonctionnalites from './RapportFAQFonctionnalites'
import { sectionBadgeClass, sectionBadgeDotClass } from '@/components/ui/badge'

const cards = [
  {
    title: 'Respiration guidée',
    description:
      'Lance des exercices courts pour revenir au calme avant un examen, un cours ou un rendez-vous.',
    tag: 'APAISANT',
    Icon: Wind,
  },
  {
    title: 'Gestion du temps',
    description:
      'Organise ton emploi du temps, définis tes priorités et évite la procrastination grâce à un suivi intelligent.',
    tag: 'PRODUCTIVITÉ',
    Icon: Clock3,
  },
  {
    title: 'Relations sociales',
    description:
      'Développe des liens sains avec tes camarades et ta famille pour renforcer ton réseau de soutien.',
    tag: 'BIEN-ÊTRE SOCIAL',
    Icon: UsersRound,
  },
  {
    title: 'Gestion du stress',
    description:
      'Identifie tes sources de stress, suis ton état émotionnel et observe ton évolution grâce à des visualisations claires.',
    tag: 'QUOTIDIEN',
    Icon: Heart,
    featured: true,
  },
  {
    title: 'Sommeil & récupération',
    description:
      'Analyse la qualité de ton sommeil et reçois des conseils pour améliorer ta récupération physique.',
    tag: 'ANALYSE IA',
    Icon: Moon,
  },
  {
    title: 'Objectifs bien-être',
    description:
      'Fixe des objectifs simples et atteignables pour avancer progressivement sans pression inutile.',
    tag: 'PROGRESSION',
    Icon: Target,
  },
]

export default function NutritionBlock() {
  return (
    <>
      <RapportFAQFonctionnalites />
      <section className="relative overflow-hidden bg-transparent px-0 py-20 font-[family-name:var(--font-zain)]">
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_22%_14%,rgba(137,94,248,0.14),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(169,135,255,0.22),transparent_34%),radial-gradient(circle_at_46%_86%,rgba(137,94,248,0.10),transparent_36%)]" />
        <div className="pointer-events-none absolute left-[-120px] top-24 hidden h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(137,94,248,0.16),transparent_68%)] blur-3xl" />
        <div className="pointer-events-none absolute right-[-160px] top-10 hidden h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(169,135,255,0.20),transparent_68%)] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="mb-16">
            <span className={sectionBadgeClass}>
              <span className={sectionBadgeDotClass} />
              Bien-être global
            </span>

            <h2 className="mt-6 text-[44px] font-bold leading-[1.04] tracking-[-0.04em] text-[var(--mindly-text-dark)] sm:text-[58px] lg:text-[66px]">
              Corps et esprit, en équilibre
            </h2>

            <p className="mt-6 max-w-[880px] font-[family-name:var(--font-zain)] text-[16px] font-normal leading-[1.75] tracking-normal text-[var(--mindly-purple-muted)]">
              Mindly prend soin de toutes les dimensions de ton bien-être :{' '}
              <span className="font-normal text-[var(--mindly-purple-muted)]">gestion du stress</span>, sommeil
              et objectifs bien-être.
            </p>
          </div>
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1480px] grid-cols-1 gap-[18px] px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:px-14 xl:grid-cols-6">
          {cards.map(({ title, description, tag, Icon, featured }) => (
            <article
              key={title}
              className={`flex min-h-[294px] flex-col rounded-[24px] p-6 shadow-[0_18px_44px_rgba(137,94,248,0.12)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_28px_62px_rgba(137,94,248,0.22)] ${
                featured
                  ? 'bg-[linear-gradient(90deg,#895ef8,#a987ff)] text-white'
                  : 'border border-[var(--mindly-border)] bg-white text-[var(--mindly-text-dark)]'
              }`}
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] ${
                  featured ? 'bg-white/16 text-white' : 'bg-[var(--mindly-bg-lavender)] text-[var(--mindly-primary)]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-[20px] font-bold leading-tight">{title}</h3>
              <p
                className={`mt-4 min-h-[112px] text-[16px] font-normal leading-[1.65] ${
                  featured ? 'text-white/88' : 'text-[var(--mindly-purple-muted)]'
                }`}
              >
                {description}
              </p>

              <span
                className={`mt-auto inline-flex w-fit rounded-full border px-4 py-2 text-[13px] font-bold leading-none ${
                  featured
                    ? 'border-white/35 bg-white/12 text-white'
                    : 'border-[var(--mindly-primary-soft)] bg-[var(--mindly-lavender-50)] text-[var(--mindly-primary)]'
                }`}
              >
                {tag}
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
