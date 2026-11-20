import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';

export default function Section({ id, eyebrow, title, description, className = '', children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-16 sm:py-24 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8"
      >
        <SectionTitle
          id={`${id}-title`}
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
      </motion.div>
    </section>
  );
}
