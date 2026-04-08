import { Box, SimpleGrid, VStack, Flex, Heading, Text, Icon, useColorModeValue } from '@chakra-ui/react'
import { Video, Mic, PenLine, Camera, Radio, BookOpen } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface CreatorType {
  icon: LucideIcon
  title: string
  description: string
}

const creatorTypes: CreatorType[] = [
  {
    icon: Video,
    title: 'YouTubers',
    description: 'Script, schedule, and track video performance across your channel.',
  },
  {
    icon: Mic,
    title: 'Podcasters',
    description: 'Plan episodes, manage show notes, and distribute to every directory.',
  },
  {
    icon: PenLine,
    title: 'Writers & Bloggers',
    description: 'Draft long-form content with AI assistance and publish to your blog.',
  },
  {
    icon: Camera,
    title: 'Social Media Creators',
    description: 'Batch-create posts and schedule across Instagram, TikTok, and X.',
  },
  {
    icon: Radio,
    title: 'Newsletter Authors',
    description: 'Write, preview, and send newsletters with built-in audience tools.',
  },
  {
    icon: BookOpen,
    title: 'Course Creators',
    description: 'Organize lesson content, drip schedules, and promotional campaigns.',
  },
]

export function BuiltForCreatorsSection() {
  const sectionBg = useColorModeValue('gray.50', 'gray.900')
  const subtext = useColorModeValue('gray.500', 'gray.400')
  const overline = useColorModeValue('gray.400', 'gray.500')
  const iconColor = useColorModeValue('pink.500', 'pink.300')
  const cardBg = useColorModeValue('white', 'gray.800')
  const cardBorder = useColorModeValue('gray.100', 'gray.700')

  return (
    <Box as="section" bg={sectionBg} py={{ base: 20, md: 32 }}>
      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <VStack spacing={{ base: 12, md: 16 }} align="stretch">
          <VStack spacing={4} align="center" textAlign="center">
            <Text
              fontSize="xs"
              fontWeight="semibold"
              textTransform="uppercase"
              letterSpacing="widest"
              color={overline}
            >
              Made for You
            </Text>
            <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="700">
              Built for every kind of creator
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} color={subtext} maxW="xl">
              Whether you make videos, write newsletters, or post reels — flowdesk adapts to your workflow.
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={6}>
            {creatorTypes.map((creator) => (
              <Flex
                key={creator.title}
                direction="column"
                gap={4}
                p={7}
                bg={cardBg}
                border="1px"
                borderColor={cardBorder}
                borderRadius="xl"
                transition="border-color 0.2s"
                _hover={{ borderColor: 'pink.300' }}
              >
                <Icon as={creator.icon} boxSize={6} color={iconColor} />
                <VStack spacing={2} align="start">
                  <Heading as="h3" fontSize="lg" fontWeight="600" fontFamily="body">
                    {creator.title}
                  </Heading>
                  <Text fontSize="sm" color={subtext} lineHeight="tall">
                    {creator.description}
                  </Text>
                </VStack>
              </Flex>
            ))}
          </SimpleGrid>
        </VStack>
      </Box>
    </Box>
  )
}
