"use client";

import { Children, isValidElement, useRef, type ReactNode } from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
}

const EASE = [0.22, 1, 0.36, 1] as const;

const wordVariants: Variants = {
  hidden: { y: "115%", rotate: 4, transition: { duration: 0.3 } },
  visible: (i: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.08, ease: EASE },
  }),
};

// Quebra o título em palavras (mantendo a classe dos trechos destacados) para cada uma subir da sua máscara
function splitWords(node: ReactNode, counter: { i: number }, className = ""): ReactNode[] {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, k) => {
      if (!part.trim()) return part;
      const i = counter.i++;
      return (
        <span key={`${i}-${k}`} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
          <motion.span custom={i} variants={wordVariants} className={`inline-block ${className}`}>
            {part}
          </motion.span>
        </span>
      );
    });
  }
  if (isValidElement(node) && node.type === "br") return [<br key={`br-${counter.i++}`} />];
  if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
    return splitWords(node.props.children, counter, node.props.className ?? className);
  }
  return Children.toArray(node).flatMap((child) => splitWords(child, counter, className));
}

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const state = inView ? "visible" : "hidden";
  const centered = align === "center";

  return (
    <div ref={ref} className={`max-w-2xl mb-10 md:mb-12 ${centered ? "mx-auto text-center" : ""}`}>
      <div className={`flex items-center gap-3 mb-4 ${centered ? "justify-center" : ""}`}>
        <motion.span
          initial="hidden"
          animate={state}
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE } } }}
          className="h-px w-10 origin-right bg-linear-to-r from-transparent to-violet"
        />
        <motion.span
          initial="hidden"
          animate={state}
          variants={{
            hidden: { opacity: 0, letterSpacing: "0.5em" },
            visible: { opacity: 1, letterSpacing: "0.2em", transition: { duration: 0.8, ease: EASE } },
          }}
          className="text-xs font-semibold uppercase text-violet"
        >
          {eyebrow}
        </motion.span>
        {centered && (
          <motion.span
            initial="hidden"
            animate={state}
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE } } }}
            className="h-px w-10 origin-left bg-linear-to-l from-transparent to-violet"
          />
        )}
      </div>

      <motion.h2 initial="hidden" animate={state} className="font-serif text-4xl font-medium sm:text-5xl md:text-[3.4rem] leading-[1.05] text-ink text-balance">
        {splitWords(title, { i: 0 })}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial="hidden"
          animate={state}
          variants={{
            hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, delay: 0.4, ease: EASE } },
          }}
          className="mt-4 text-base md:text-lg leading-relaxed text-mute"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
