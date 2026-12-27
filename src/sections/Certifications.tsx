import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { certifications } from '@/data/content'
import type { Certification } from '@/data/content'

const BADGE_COLOR: Record<Certification['badge'], string> = {
  gold: '#c98a4b',
  silver: '#b0b0b6',
  bronze: '#8a5a34',
}

const ROW =
  'group grid gap-x-10 gap-y-4 border-t border-line py-7 transition-colors duration-300 md:grid-cols-[1fr_13rem_6.5rem] lg:grid-cols-[1fr_16.5rem_6.5rem] md:items-baseline'

export function Certifications() {
  return (
    <section id="certifications" className="relative bg-void px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="06" label="Certifications" />

        <div className="border-b border-line">
          {certifications.map((cert) => {
            const content = (
              <>
                <div className={cert.link ? 'transition-transform duration-500 md:group-hover:translate-x-3' : ''}>
                  <h3
                    className={`font-display text-xl leading-snug text-bone transition-colors duration-300 md:text-2xl ${cert.link ? 'group-hover:text-accent' : ''}`}
                  >
                    {cert.title}
                  </h3>
                  <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-mist">{cert.description}</p>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 font-display text-[13px] uppercase tracking-[0.2em] text-bone">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: BADGE_COLOR[cert.badge] }} />
                    {cert.organization}
                  </div>
                  {cert.credentialId && (
                    <div className="mt-2 break-all font-body text-xs leading-relaxed text-mist">ID {cert.credentialId}</div>
                  )}
                </div>

                {cert.link && (
                  <span className="font-display text-[13px] uppercase tracking-[0.2em] text-mist transition-colors group-hover:text-accent md:text-right">
                    Verify →
                  </span>
                )}
              </>
            )

            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                {cert.link ? (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" data-cursor="VERIFY" className={ROW}>
                    {content}
                  </a>
                ) : (
                  <div className={ROW}>{content}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
