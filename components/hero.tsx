"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Github, Linkedin, Mail, Instagram } from "lucide-react"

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
        <motion.div
          className="mx-auto mb-8 h-40 w-40 overflow-hidden rounded-full border border-primary/60 bg-background shadow-[0_0_40px_rgba(59,130,246,0.45)] md:h-48 md:w-48"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05, rotate: 1.5 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="h-full w-full"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/shravan-profile.jpg"
              alt="Shravan portrait"
              width={220}
              height={220}
              className="h-full w-full object-cover"
              priority
            />
          </motion.div>
        </motion.div>
        <h1 className="text-pretty font-serif text-4xl md:text-6xl font-semibold tracking-tight">
          Hi, I’m <span className="text-primary drop-shadow">Shravan</span> — a passionate
          <br className="hidden md:block" />
          <span className="text-foreground/90"> AIML Engineer & Data Analyst.</span>
        </h1>
        <p className="mt-3 text-sm md:text-base text-foreground/80">
          Turning raw data into clear insights that help people make better decisions.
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

      <div className="relative z-10 mt-4 flex items-center justify-center gap-3 text-muted-foreground">
        <a
          href="https://github.com/shauu389"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border/60 bg-background/60 p-2 shadow-sm text-pink-500 transition hover:border-pink-500/80 hover:text-pink-500 hover:shadow-[0_0_18px_rgba(236,72,153,0.5)]"
          aria-label="GitHub profile"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/shravan-sakpal-9b06a9322"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border/60 bg-background/60 p-2 shadow-sm text-pink-500 transition hover:border-pink-500/80 hover:text-pink-500 hover:shadow-[0_0_18px_rgba(236,72,153,0.5)]"
          aria-label="LinkedIn profile"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href="mailto:shravansakpal40@gmail.com"
          className="rounded-full border border-border/60 bg-background/60 p-2 shadow-sm text-pink-500 transition hover:border-pink-500/80 hover:text-pink-500 hover:shadow-[0_0_18px_rgba(236,72,153,0.5)]"
          aria-label="Send email"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href="https://www.instagram.com/shravansakpal_01"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border/60 bg-background/60 p-2 shadow-sm text-pink-500 transition hover:border-pink-500/80 hover:text-pink-500 hover:shadow-[0_0_18px_rgba(236,72,153,0.5)]"
          aria-label="Instagram profile"
        >
          <Instagram className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
