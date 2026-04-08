import { Box, Flex, VStack, Heading, Text, Icon, useColorModeValue } from '@chakra-ui/react'
import { Calendar, Sparkles, Share2 } from 'lucide-react'
import type { LucideIcon, } from 'lucide-react'
import type { ReactElement } from 'react'
import { MockCalendarPreview } from './mock-calendar-preview'
import { MockWritingStudio } from './mock-writing-studio'
import { MockPublishingDash } from './mock-publishing-dash'

interface DeepDive {
  icon: LucideIcon
  label: string
  title: string
  description: string
  highlights: string[]
  mock: ReactElement
}

const deepDives: DeepDive[] = [
  {
    icon: Calendar,
    label: 'Content Calendar',
    title: 'See your entire strategy at a glance',
    description:
      'Drag, drop, and reschedule across weeks. Color-coded by platform, status, and content type so nothing slips through.',
    highlights: ['Drag-and-drop scheduling', 'Multi-platform view', 'Deadline tracking'],
    mock: <MockCalendarPreview />,
  },
  {
    icon: Sparkles,
    label: 'AI Writing Studio',
    title: 'Write faster without losing your voice',
    description:
      'An AI trained on your past content that drafts, repurposes, and refines — so every caption, script, and blog post sounds authentically you.',
    highlights: ['Voice-matched drafts', 'Cross-format repurposing', 'One-click refinement'],
    mock: <MockWritingStudio />,
  },
  {
    icon: Share2,
    label: 'Multi-Platform Publishing',
    title: 'One click. Every platform. Done.',
    description:
      'Connect Instagram, YouTube, TikTok, LinkedIn, X, and more. Format-aware publishing adapts your content to each platform automatically.',
    highlights: ['12+ platform integrations', 'Auto-format adaptation', 'Scheduled publishing'],
    mock: <MockPublishingDash />,
  },
]

export function FeatureDeepDiveSection() {
  const subtext = useColorModeValue('gray.500', 'gray.400')
  const labelColor = useColorModeValue('pink.500', 'pink.400')
  const iconBg = useColorModeValue('pink.50', 'pink.900')
  const iconColor = useColorModeValue('pink.500', 'pink.300')
  const highlightBg = useColorModeValue('gray.50', 'gray.800')
  const sectionHeadingColor = useColorModeValue('gray.400', 'gray.500')

  return (
    <Box as="section" py={{ base: 20, md: 32 }}>
      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <VStack spacing={{ base: 20, md: 28 }} align="stretch">
          <VStack spacing={4} align="center" textAlign="center">
            <Text
              fontSize="xs"
              fontWeight="semibold"
              textTransform="uppercase"
              letterSpacing="widest"
              color={sectionHeadingColor}
            >
              Deep Dive
            </Text>
            <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="700">
              Everything you need, nothing you don't
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} color={subtext} maxW="xl">
              Three powerful tools designed to replace your entire content workflow.
            </Text>
          </VStack>

          {deepDives.map((item, index) => (
            <DeepDiveItem
              key={item.label}
              item={item}
              reverse={index % 2 === 1}
              labelColor={labelColor}
              subtext={subtext}
              iconBg={iconBg}
              iconColor={iconColor}
              highlightBg={highlightBg}
            />
          ))}
        </VStack>
      </Box>
    </Box>
  )
}

interface DeepDiveItemProps {
  item: DeepDive
  reverse: boolean
  labelColor: string
  subtext: string
  iconBg: string
  iconColor: string
  highlightBg: string
}

function DeepDiveItem({ item, reverse, labelColor, subtext, iconBg, iconColor, highlightBg }: DeepDiveItemProps) {
  return (
    <Flex
      direction={{ base: 'column', lg: reverse ? 'row-reverse' : 'row' }}
      align="center"
      gap={{ base: 10, lg: 16 }}
    >
      <VStack flex={1} spacing={5} align={{ base: 'center', lg: 'start' }} textAlign={{ base: 'center', lg: 'left' }}>
        <Flex align="center" gap={3}>
          <Flex w={10} h={10} borderRadius="full" bg={iconBg} align="center" justify="center">
            <Icon as={item.icon} boxSize={5} color={iconColor} />
          </Flex>
          <Text fontSize="sm" fontWeight="semibold" color={labelColor} textTransform="uppercase" letterSpacing="wide">
            {item.label}
          </Text>
        </Flex>

        <Heading as="h3" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700" fontFamily="heading">
          {item.title}
        </Heading>

        <Text fontSize={{ base: 'md', md: 'lg' }} color={subtext} lineHeight="tall" maxW="lg">
          {item.description}
        </Text>

        <Flex gap={3} flexWrap="wrap" pt={2} justify={{ base: 'center', lg: 'flex-start' }}>
          {item.highlights.map((h) => (
            <Text key={h} fontSize="sm" fontWeight="medium" bg={highlightBg} px={4} py={2} borderRadius="full">
              {h}
            </Text>
          ))}
        </Flex>
      </VStack>

      <Box flex={1} w="full">
        {item.mock}
      </Box>
    </Flex>
  )
}
