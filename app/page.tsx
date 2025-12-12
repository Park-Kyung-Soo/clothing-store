import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ValuesSection from "@/components/values-section"
import StorySection from "@/components/story-section"
import TeamSection from "@/components/team-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ValuesSection />
      <StorySection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
