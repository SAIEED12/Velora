"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ title, subtitle, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`text-center ${className}`}
    >
      <h2 className="heading-playfair text-3xl font-bold text-[var(--text-primary)] md:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="mx-auto my-4 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent shadow-[0_0_20px_rgba(183,146,87,0.2)]" />
      {subtitle ? (
        <p className="mx-auto max-w-2xl text-sm leading-7 text-[var(--text-secondary)] md:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
