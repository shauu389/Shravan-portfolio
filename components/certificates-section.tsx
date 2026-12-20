"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Award, Eye } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Certificate = {
  title: string
  issuer: string
  period: string
  description: string
  fileId?: string
  previewUrl?: string
}

const previewUrl = (certificate: Certificate) =>
  certificate.previewUrl ?? `https://drive.google.com/file/d/${certificate.fileId}/preview`

const certificates: Certificate[] = [
  {
    title: "Data Analytics",
    issuer: "Deloitte",
    period: "Jan 2026",
    fileId: "1qjbN8flindt5tWSrn96c55IP7y2u30FV",
    description: "Completed Deloitte’s data analytics certification covering analysis, insights, and business decision-making.",
  },
  {
    title: "Python",
    issuer: "Online Course",
    period: "Jun 2025",
    fileId: "1ESnx6rbDT9QoM4uMXoFTfINflawO-fn6",
    description: "Certification in Python programming fundamentals and practical application.",
  },
  {
    title: "IBM SkillsBuild",
    issuer: "IBM SkillsBuild",
    period: "Jun 2025",
    fileId: "1RHoBMwIU_fngkOvJpemGONxgBd_NZIPD",
    description: "Completion certificate from IBM SkillsBuild professional skills training.",
  },
  {
    title: "Cybersecurity",
    issuer: "Online Course",
    period: "Mar 2026",
    fileId: "1rRFEkta9fAYs7C45ezkG6m5yyqaYgweV",
    description: "Course covering cybersecurity fundamentals and safe digital practices.",
  },
  {
    title: "Introduction to Data Analytics",
    issuer: "Online Course",
    period: "Jul 2026",
    previewUrl: "/certificates/introduction-to-data-analytics.pdf",
    description: "Completed an introduction to data analytics course covering core analytics concepts.",
  },
  {
    title: "Data Science and Machine Learning Internship",
    issuer: "Internship",
    period: "2026",
    previewUrl: "/certificates/data-science-machine-learning-internship.pdf",
    description: "Completed a data science and machine learning internship covering Python, data analysis, and ML fundamentals.",
  },
]

export default function CertificatesSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mb-8 md:mb-10">
        <h2 className="font-serif text-3xl font-semibold">Certificates</h2>
        <p className="mt-2 text-muted-foreground">
          Courses and certifications completed during my engineering journey.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <motion.article
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
          >
            <Card className="h-full border-border bg-card/50 transition-all hover:shadow-[0_0_0_1px_hsl(var(--color-primary)/.6),0_8px_32px_-8px_hsl(var(--color-primary)/.2)]">
              <CardHeader className="pb-3">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{cert.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {cert.issuer} • {cert.period}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{cert.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`View ${cert.title} certificate`}
                  onClick={() => setSelectedCertificate(cert)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Certificate
                </Button>
              </CardContent>
            </Card>
          </motion.article>
        ))}
      </div>

      <Dialog
        open={selectedCertificate !== null}
        onOpenChange={(open) => !open && setSelectedCertificate(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
          {selectedCertificate && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedCertificate.title} Certificate</DialogTitle>
                <DialogDescription>
                  {selectedCertificate.issuer} - {selectedCertificate.period}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-md border border-border bg-muted">
                <iframe
                  src={previewUrl(selectedCertificate)}
                  title={`${selectedCertificate.title} certificate`}
                  className="h-[70vh] w-full"
                  loading="lazy"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
