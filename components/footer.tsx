import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">© Shravan 2025. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/shauu389"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/shravan-sakpal-9b06a9322"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:hello@example.com"
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/20 text-muted-foreground transition-all hover:text-primary hover:shadow-[0_0_0_4px_hsl(var(--color-primary)/.2)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
