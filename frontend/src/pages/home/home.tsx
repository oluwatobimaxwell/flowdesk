import { VStack } from '@chakra-ui/react'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { HeroSection } from './components/hero-section'
import { SocialProofBar } from './components/social-proof-bar'
import { FeaturesSection } from './components/features-section'
import { FeatureDeepDiveSection } from './components/feature-deep-dive-section'
import { BuiltForCreatorsSection } from './components/built-for-creators-section'
import { IntegrationsSection } from './components/integrations-section'
import { TestimonialSection } from './components/testimonial-section'
import { CtaSection } from './components/cta-section'

export default function HomePage() {
  const { isAuthenticated } = useAuth()

  return (
    <VStack spacing={0} align="stretch">
      <HeroSection isAuthenticated={isAuthenticated} />
      <SocialProofBar />
      <FeaturesSection />
      <FeatureDeepDiveSection />
      <BuiltForCreatorsSection />
      <IntegrationsSection />
      <TestimonialSection />
      <CtaSection isAuthenticated={isAuthenticated} />
    </VStack>
  )
}
