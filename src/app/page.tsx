import { Header } from '@/widgets/header'
import { Footer } from '@/widgets/footer'
import { HeroSection } from '@/features/landing/components/hero-section'
import { FeaturesSection } from '@/features/landing/components/features-section'
import { DashboardPreviewSection } from '@/features/landing/components/dashboard-preview-section'
import { CTASection } from '@/features/landing/components/cta-section'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <DashboardPreviewSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
