import { motion } from 'framer-motion';

interface SectionTitleProps {
  label: string;
  title: string;
  centered?: boolean;
}

export default function SectionTitle({ label, title, centered = true }: SectionTitleProps) {
  return (
    <motion.div
      className={`mb-12 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-[var(--primary)] uppercase text-sm font-semibold tracking-wide">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mt-2">
        {title}
      </h2>
    </motion.div>
  );
}
