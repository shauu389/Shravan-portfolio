"use client"

import type React from "react"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { SiMysql, SiPython } from "react-icons/si"
import { PiMicrosoftExcelLogo } from "react-icons/pi"
import { TbChartBar } from "react-icons/tb"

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
          <Card className="bg-card/50 border border-primary/40 rounded-2xl">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/DSCN3147.jpg"
                  alt="Shravan profile avatar"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "60% 17%" }}
                  sizes="112px"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold">About Me</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  I’m Shravan, currently pursuing engineering in my final year with a strong interest in data
                  analytics. I enjoy working with data to uncover trends, build meaningful visualizations, and turn
                  insights into decisions. My toolkit includes Python, SQL, and modern AI/ML frameworks.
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
          <div className="mt-6 grid grid-cols-4 gap-4 sm:gap-6">
            <Tech icon={<PiMicrosoftExcelLogo className="h-7 w-7" />} label="Excel" />
            <Tech icon={<SiMysql className="h-7 w-7" />} label="SQL" />
            <Tech icon={<SiPython className="h-7 w-7" />} label="Python" />
            <Tech icon={<TbChartBar className="h-7 w-7" />} label="Power BI" />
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
