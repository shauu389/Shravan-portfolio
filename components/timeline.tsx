"use client"

import { Briefcase, GraduationCap, Award } from "lucide-react"
import { motion } from "framer-motion"

type Entry = {
  title: string
  org: string
  period: string
  description: string
  type: "work" | "education" | "award"
}

const entries: Entry[] = [
  {
    title: "12th Grade",
    org: "A.G. High School, Dapoli",
    period: "Completed",
    description: "Completed 12th standard with 60%.",
    type: "education",
  },
  {
    title: "B.Tech Engineering (Final Year)",
    org: "Gharda Institute of Technology",
    period: "Present",
    description: "Currently in my final year of engineering with a strong focus on data analytics.",
    type: "education",
  },
  {
    title: "Work Experience",
    org: "Crystal Findings",
    period: "1 — 3 months",
    description: "Worked with crystalfindings.com, gaining hands-on professional experience.",
    type: "work",
  },
]

const iconMap = {
  work: <Briefcase className="h-4 w-4" />,
  education: <GraduationCap className="h-4 w-4" />,
  award: <Award className="h-4 w-4" />,
}

export default function Timeline() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <h2 className="font-serif text-3xl font-semibold">Experience & Education</h2>
      <p className="mt-2 text-muted-foreground">My education and work experience so far.</p>

      <div className="mt-10 relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" aria-hidden />
        <div className="space-y-10">
          {entries.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative md:grid md:grid-cols-2 md:items-center"
            >
              <div
                className="absolute left-0 top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)] md:left-1/2 md:-translate-x-1/2"
                aria-hidden
              />

              <div
                className={`pl-10 pr-4 md:pl-0 ${
                  i % 2 === 0
                    ? "md:col-start-1 md:pr-8 md:text-right"
                    : "md:col-start-2 md:pl-8"
                }`}
              >
                <EntryContent entry={e} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EntryContent({ entry }: { entry: Entry }) {
  return (
    <>
      <Badge type={entry.type} />
      <h3 className="mt-2 font-medium">{entry.title}</h3>
      <p className="text-sm text-muted-foreground">
        {entry.org} • {entry.period}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{entry.description}</p>
    </>
  )
}

function Badge({ type }: { type: Entry["type"] }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
      <span className="text-primary">{iconMap[type]}</span>
      <span className="capitalize">{type}</span>
    </div>
  )
}
