import { Button } from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function EmptyState({ icon, title, description, actionLabel, actionHref }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-md mx-auto"
    >
      <div className="w-24 h-24 rounded-full bg-[rgba(111,211,192,0.12)] flex items-center justify-center mb-6 text-[var(--accent-primary)]">
        {icon}
      </div>
      <h3 className="heading-playfair text-2xl font-bold text-[var(--text-on-light)] mb-3">{title}</h3>
      <p className="text-[var(--text-on-light-muted)] mb-8 leading-relaxed">
        {description}
      </p>
      
      {actionLabel && actionHref && (
        <Link 
          href={actionHref}
          className="inline-flex items-center justify-center rounded-full bg-[var(--accent-primary)] text-black font-medium px-8 py-3"
        >
          {actionLabel}
        </Link>
      )}
    </motion.div>
  );
}
