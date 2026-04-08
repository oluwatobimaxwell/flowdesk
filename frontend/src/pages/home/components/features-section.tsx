import { Box, SimpleGrid, VStack, Flex, Heading, Text, Icon, useColorModeValue } from '@chakra-ui/react'
import { Calendar, Sparkles, Share2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: Calendar,
    title: 'Plan with clarity',
    description:
      'A visual calendar that makes your content strategy tangible. See every post, every platform, every deadline — at a glance.',
  },
  {
    icon: Sparkles,
    title: 'Write with intelligence',
    description:
      'An AI assistant trained on your voice. Draft, repurpose, and refine content across formats until every word sounds like you.',
  },
  {
    icon: Share2,
    title: 'Publish everywhere',
    description:
      'Connect all your platforms. Write once, publish to Instagram, X, LinkedIn, TikTok, YouTube, and your blog in one click.',
  },
]

export function FeaturesSection() {
  const sectionBg = useColorModeValue('gray.50', 'gray.900')
  const iconBg = useColorModeValue('pink.50', 'pink.900')
  const iconColor = useColorModeValue('pink.500', 'pink.300')
  const subtext = useColorModeValue('gray.500', 'gray.400')

  return (
    <Box as="section" bg={sectionBg} py={{ base: 20, md: 32 }}>
      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <VStack spacing={{ base: 14, md: 20 }} align="stretch">
          <VStack spacing={4} align="center" textAlign="center">
            <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="700">
              Built for the way you create
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} color={subtext} maxW="xl">
              Three core tools that replace your entire content stack.
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 12, md: 10 }}>
            {features.map((feature) => (
              <VStack
                key={feature.title}
                spacing={5}
                align={{ base: 'center', md: 'start' }}
                textAlign={{ base: 'center', md: 'left' }}
              >
                <Flex w={14} h={14} borderRadius="full" bg={iconBg} align="center" justify="center">
                  <Icon as={feature.icon} boxSize={6} color={iconColor} />
                </Flex>
                <VStack spacing={2} align={{ base: 'center', md: 'start' }}>
                  <Heading as="h3" fontSize="xl" fontWeight="600" fontFamily="body">
                    {feature.title}
                  </Heading>
                  <Text fontSize="md" color={subtext} lineHeight="tall">
                    {feature.description}
                  </Text>
                </VStack>
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </Box>
    </Box>
  )
}
