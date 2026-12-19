"use client"

import type React from "react"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { SiReact, SiNodedotjs, SiPython, SiMongodb, SiOpenai } from "react-icons/si"

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0">
                <Image
                  src="/developer-avatar.png"
                  alt="Shravan profile avatar"
                  fill
                  className="rounded-full object-cover"
                  sizes="96px"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold">About Me</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  I’m Shravan, an AI & Web Developer focused on building useful, delightful experiences. I enjoy solving
                  complex problems with clean code, scalable systems, and human-centered design. My toolkit includes
                  React, Node.js, Python, and modern AI/ML frameworks.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="md:pl-4"
        >
          <h3 className="font-serif text-xl font-semibold">Tools & Technologies</h3>
          <p className="mt-2 text-sm text-muted-foreground">A snapshot of the technologies I love using:</p>
          <div className="mt-6 grid grid-cols-5 gap-4 sm:gap-6">
            <Tech icon={<SiReact className="h-7 w-7" />} label="React" />
            <Tech icon={<SiNodedotjs className="h-7 w-7" />} label="Node.js" />
            <Tech icon={<SiPython className="h-7 w-7" />} label="Python" />
            <Tech icon={<SiMongodb className="h-7 w-7" />} label="MongoDB" />
            <Tech icon={<SiOpenai className="h-7 w-7" />} label="AI/ML" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Tech({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="group flex flex-col items-center gap-1 rounded-md border border-border bg-muted/20 p-4 hover:bg-muted/30 transition-colors">
      <div className="text-primary group-hover:drop-shadow-[0_0_8px_hsl(var(--color-primary))]">{icon}</div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
