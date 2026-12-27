import { Suspense, lazy, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { skills } from '@/data/content'
import { SKILL_ICONS } from '@/data/skillIcons'
import { usePointer } from '@/hooks/usePointer'
import { useInViewOnce } from '@/hooks/useInViewOnce'
import { useIsMobile, useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const SkillsCanvas = lazy(() => import('@/three/SkillsCanvas').then((m) => ({ default: m.SkillsCanvas })))

const CATEGORY_LABEL: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data & Storage',
  cloud: 'Cloud & DevOps',
  tools: 'Tooling',
}

export function Skills() {
  const pointer = usePointer()
  const [hovered, setHovered] = useState<{ name: string; category: string } | null>(null)
  const isMobile = useIsMobile()
  // Below lg the constellation sits under the copy instead of behind it (matches the lg: classes below)
  const stacked = useMediaQuery('(max-width: 1023px)')
  const reducedMotion = usePrefersReducedMotion()
  const { ref: canvasRef, inView } = useInViewOnce<HTMLDivElement>()
  const showCanvas = !reducedMotion && inView

  return (
    <section id="skills" className="relative flex flex-col overflow-hidden bg-void px-6 py-32 md:px-10 lg:block lg:min-h-screen">
      <div
        ref={canvasRef}
        className="relative order-last -mx-6 mt-6 h-[24rem] md:-mx-10 md:h-[34rem] lg:absolute lg:inset-0 lg:m-0 lg:h-auto"
      >
        {showCanvas ? (
          <Suspense fallback={null}>
            <SkillsCanvas
              pointer={pointer}
              onHover={setHovered}
              quality={isMobile ? 'low' : 'high'}
              isMobile={isMobile}
              compact={stacked}
            />
          </Suspense>
        ) : (
          <div className="flex h-full flex-wrap content-center justify-center gap-3 p-6 lg:opacity-40">
            {skills.map((s) => {
              const entry = SKILL_ICONS[s.name]
              const Icon = entry?.icon
              return (
                <button
                  key={s.name}
                  type="button"
                  onFocus={() => setHovered({ name: s.name, category: s.group })}
                  onBlur={() => setHovered(null)}
                  onMouseEnter={() => setHovered({ name: s.name, category: s.group })}
                  onMouseLeave={() => setHovered(null)}
                  className="group flex items-center gap-2 rounded-full border border-line bg-void/40 px-4 py-2 font-body text-[13px] text-mist transition-colors duration-300 hover:border-accent/60 hover:text-bone"
                  style={{ ['--icon-color' as string]: entry?.color ?? '#c98a4b' }}
                >
                  {Icon ? (
                    <Icon
                      size={14}
                      className="text-mist transition-colors duration-300 group-hover:text-[var(--icon-color)]"
                    />
                  ) : null}
                  {s.name}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Blend the constellation into the neighboring sections and keep the copy legible over it */}
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-void via-transparent to-void lg:block" />
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-void via-void/35 to-void/5 lg:block" />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ boxShadow: 'inset 0 0 220px 90px rgba(10,10,11,0.85)' }}
      />

      {/* Sits above the nodes (z-index up to 20) without blocking their hover */}
      <div className="pointer-events-none relative z-[21] mx-auto flex w-full max-w-6xl flex-col justify-center lg:min-h-[calc(100vh-16rem)]">
        <SectionHeading number="04" label="Tech Stack" />

        <div className="max-w-md">
          <h3 className="font-display text-3xl leading-tight text-bone md:text-4xl">
            Technologies I reach for, in one continuous system.
          </h3>
          <p className="mt-6 font-body text-sm leading-relaxed text-mist">
            Hover any node in the constellation to see where it fits.
          </p>

          <div className="relative mt-10 h-16">
            <AnimatePresence mode="wait">
              {hovered ? (
                <motion.div
                  key={hovered.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="border-l border-accent pl-4"
                >
                  <div className="font-display text-xl text-bone">{hovered.name}</div>
                  <div className="font-display text-xs uppercase tracking-[0.3em] text-accent">
                    {CATEGORY_LABEL[hovered.category] ?? hovered.category}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-display text-[13px] uppercase tracking-[0.3em] text-mist"
                >
                  {skills.length} technologies
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
