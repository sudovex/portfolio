import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { certifications } from '@/data/content'
import type { Certification } from '@/data/content'
import { useIsMobile } from '@/hooks/useMediaQuery'

const BADGE_COLOR: Record<Certification['badge'], string> = {
  gold: '#c98a4b',
  silver: '#9a9a9f',
  bronze: '#8a5a34',
}

const PANEL = 'group relative block bg-void p-8 transition-colors duration-300 hover:bg-charcoal'

export function Certifications() {
  const isMobile = useIsMobile()

  return (
    <section id="certifications" className="relative bg-void px-6 py-32 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="06" label="Certifications" />

        <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {certifications.map((cert, i) => {
            // The panel stays opaque so the grid's line colour never shows through while the content fades in
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: isMobile ? 0 : i * 0.1, duration: 0.6 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: BADGE_COLOR[cert.badge] }}
                    />
                    <span className="font-display text-xs uppercase tracking-[0.25em] text-mist">
                      {cert.organization}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl text-bone">{cert.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-mist">{cert.description}</p>
                </div>

                {cert.link && (
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-4">
                    <span className="min-w-0 break-all font-body text-xs text-mist">ID {cert.credentialId}</span>
                    <span className="shrink-0 font-display text-xs uppercase tracking-[0.2em] text-mist transition-colors group-hover:text-accent">
                      Verify →
                    </span>
                  </div>
                )}
              </motion.div>
            )

            return cert.link ? (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className={PANEL}
              >
                {content}
              </a>
            ) : (
              <div key={cert.title} className={PANEL}>
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
