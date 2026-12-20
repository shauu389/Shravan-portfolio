"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ContactForm() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 600))
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out — I will get back to you soon.",
      })
      ;(e.currentTarget as HTMLFormElement).reset()
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email me directly.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mb-8 md:mb-10">
        <h2 className="font-serif text-3xl font-semibold">Get in touch</h2>
        <p className="mt-2 text-muted-foreground">Have an idea or opportunity? Let’s chat.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm">
              Name
            </label>
            <Input id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm">
              Email
            </label>
            <Input id="email" type="email" name="email" placeholder="you@example.com" required />
          </div>
          <div className="grid gap-2">
            <label htmlFor="message" className="text-sm">
              Message
            </label>
            <Textarea id="message" name="message" placeholder="How can I help?" rows={5} required />
          </div>
          <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90">
            {loading ? "Sending…" : "Send Message"}
          </Button>
        </form>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Prefer email or socials? Reach me here:</p>
          <div className="relative z-10 flex items-center gap-3">
            <a
              href="https://github.com/shauu389"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/shravan-sakpal-9b06a9322"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:shravansakpal40@gmail.com"
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
