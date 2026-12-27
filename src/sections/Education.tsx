import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { education } from '@/data/content'

/** Drops onto the "M" of Master's and settles at a tilt. */
function GraduationCap() {
  return (
    <motion.svg
      viewBox="0 0 48 34"
      aria-hidden
      initial={{ opacity: 0, y: -28, rotate: 8 }}
      whileInView={{ opacity: 1, y: 0, rotate: -24 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 220, damping: 13 }}
      className="pointer-events-none absolute -left-[0.46em] -top-[0.6em] w-[1.3em] overflow-visible"
    >
      <path d="M12 15v8c0 3.5 5.4 6 12 6s12-2.5 12-6v-8z" fill="var(--color-accent-dim)" />
      <path d="M24 2 47 12.5 24 23 1 12.500z" fill="var(--color-accent)" />
      <path d="M24 12.5 41 16v9" fill="none" stroke="var(--color-bone)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M41 24l-2.2 7h4.400z" fill="var(--color-bone)" />
    </motion.svg>
  )
}

export function Education() {
  return (
    <section id="education" className="relative bg-charcoal px-6 py-24 md:py-32 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="07" label="Education" />

        <div className="flex flex-col">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10"
            >
              <span className="font-display text-[13px] text-accent">{edu.year}</span>

              <div>
                <h3 className="font-display text-2xl leading-tight text-bone md:text-4xl">
                  {edu.degree.split(' ').map((word, wi) => (
                    <span key={wi} className="relative mr-3 inline-block">
                      {wi === 0 && word === 'Master' && <GraduationCap />}
                      {word}
                    </span>
                  ))}
                </h3>
                <p className="mt-3 font-body text-sm text-mist">{edu.institution}</p>
                <p className="font-body text-[13px] text-mist">{edu.location}</p>
                <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-mist">{edu.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {edu.courses.map((course) => (
                    <span key={course} className="rounded-full border border-line px-3 py-1 font-body text-xs text-mist">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
