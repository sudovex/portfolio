import { motion } from 'framer-motion'

export function SectionHeading({
  number,
  label,
  center = false,
}: {
  number: string
  label: string
  /** Small centred label, for sections that open with their own oversized headline */
  center?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6 }}
      className={center ? 'mb-10 flex items-center justify-center gap-4' : 'mb-12 flex items-center gap-5 md:mb-16'}
    >
      {center ? (
        <>
          <span className="font-display text-[13px] text-accent">{number}</span>
          <span className="h-px w-10 bg-line" />
          <h2 className="font-display text-[13px] uppercase tracking-[0.35em] text-mist">{label}</h2>
        </>
      ) : (
        <>
          <h2 className="flex items-start gap-3 font-display text-4xl leading-none text-bone md:text-6xl">
            {label}
            <span className="font-display text-[13px] tracking-normal text-accent md:text-sm">{number}</span>
          </h2>
          <span className="h-px flex-1 bg-line" />
        </>
      )}
    </motion.div>
  )
}
