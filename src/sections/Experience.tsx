import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { Counter } from '@/components/Counter'
import { profile } from '@/data/content'

export function Experience() {
  return (
    <section id="experience" className="relative bg-charcoal px-6 py-24 md:py-32 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="03" label="Experience" />

        <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display text-[8.5rem] leading-[0.85] text-bone md:text-[13rem]"
            >
              <Counter to={profile.yearsExperience} />
              <span className="text-accent">+</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 font-display text-[13px] uppercase tracking-[0.35em] text-mist"
            >
              Years of Experience
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="border-l border-accent/40 pl-6 md:pl-10"
          >
            <div className="flex items-center gap-3 font-display text-[13px] uppercase tracking-[0.3em] text-accent">
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute h-3 w-3 animate-ping rounded-full bg-accent/40" />
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              Currently
            </div>
            <h3 className="mt-5 text-balance font-display text-3xl leading-tight text-bone md:text-5xl">
              {profile.currentTitle} at {profile.currentCompany}
            </h3>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-mist">{profile.bio}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
