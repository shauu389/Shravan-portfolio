"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Github, ExternalLink } from "lucide-react"

type Project = {
  title: string
  description: string
  image: string
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    title: "AI Chat Assistant",
    description: "Conversational AI assistant that helps users with queries using modern LLMs and smart context handling.",
    image: "/ai-chat-assistant.jpg",
    github: "#",
    demo: "#",
  },
  {
    title: "Hospital Management System",
    description: "End-to-end hospital management system for handling patients, staff, appointments, and medical records.",
    image: "/realtime-dashboard.jpg",
    github: "#",
    demo: "#",
  },
  {
    title: "Pitch Nest",
    description: "Platform to create, organize, and share startup or product pitches in a clean, structured way.",
    image: "/docs-site.jpg",
    demo: "#",
  },
  {
    title: "Portfolio Generator",
    description: "Tool that quickly generates modern developer portfolios with clean layouts and best practices baked in.",
    image: "/portfolio-generator.png",
    github: "#",
  },
]

export default function ProjectsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mb-8 md:mb-10">
        <h2 className="font-serif text-3xl font-semibold">Projects</h2>
        <p className="mt-2 text-muted-foreground">
          Selected work demonstrating my approach to building reliable, elegant software.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
          >
            <Card className="group overflow-hidden border-border bg-card/50 transition-all hover:shadow-[0_0_0_1px_hsl(var(--color-primary)/.6),0_8px_32px_-8px_hsl(var(--color-primary)/.2)]">
              <div className="relative h-40 w-full">
                <Image
                  src={p.image || "/placeholder.svg"}
                  alt={`${p.title} cover`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  {p.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={p.github} aria-label={`${p.title} GitHub`}>
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {p.demo && (
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                      <a href={p.demo} aria-label={`${p.title} demo`}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
