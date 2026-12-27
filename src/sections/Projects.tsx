import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { projects } from '@/data/content'

const LINK =
  'py-2 font-display text-[13px] uppercase tracking-[0.2em] text-mist transition-colors duration-300 hover:text-accent'

export function Projects() {
  return (
    <section id="projects" className="relative bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="05" label="Projects" />

        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="flex flex-col"
            >
              <h3 className="text-balance font-display text-xl leading-snug text-bone">{project.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-mist">{project.description}</p>
              <p className="mt-4 font-body text-[13px] text-bone/80">{project.technologies.join(' · ')}</p>

              <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title}`}
                    data-cursor="VIEW"
                    className={LINK}
                  >
                    View →
                  </a>
                )}
                {project.note && (
                  <span className="py-2 font-display text-[13px] uppercase tracking-[0.2em] text-mist">{project.note}</span>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source code of ${project.title}`}
                    data-cursor="OPEN"
                    className={LINK}
                  >
                    Source
                  </a>
                )}
                {project.videoDemo && (
                  <a
                    href={project.videoDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Demo video of ${project.title}`}
                    data-cursor="PLAY"
                    className={LINK}
                  >
                    Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
