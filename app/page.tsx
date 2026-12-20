import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import AboutSection from "@/components/about-section"
import ProjectsGrid from "@/components/projects-grid"
import Timeline from "@/components/timeline"
import CertificatesSection from "@/components/certificates-section"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" aria-label="Hero">
          <Hero />
        </section>
        <section id="about" aria-label="About Shravan" className="scroll-mt-24">
          <AboutSection />
        </section>
        <section id="projects" aria-label="Projects" className="scroll-mt-24">
          <ProjectsGrid />
        </section>
        <section id="experience" aria-label="Experience & Education" className="scroll-mt-24">
          <Timeline />
        </section>
        <section id="certificates" aria-label="Certificates" className="scroll-mt-24">
          <CertificatesSection />
        </section>
        <section id="contact" aria-label="Contact" className="scroll-mt-24">
          <ContactForm />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
