"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
      {/* Glowing accent behind name */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-56 w-56 md:h-80 md:w-80 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-pretty font-serif text-4xl md:text-6xl font-semibold tracking-tight">
          Hi, I’m <span className="text-primary drop-shadow">Shravan</span> — a passionate
          <br className="hidden md:block" />
          <span className="text-foreground/90">AI & Web Developer.</span>
        </h1>
        <p className="mt-4 text-balance text-muted-foreground md:text-lg">
          I craft performant, accessible products with modern AI, React, and cloud-native tooling.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="#projects">View Projects</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/resume.pdf" download>
              Download Resume
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
