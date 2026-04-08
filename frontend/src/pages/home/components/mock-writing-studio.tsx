import { Box, Flex, HStack, VStack, Text, Icon, useColorModeValue } from '@chakra-ui/react'
import { Sparkles, Bold, Italic, List, AlignLeft, Redo, Undo } from 'lucide-react'
import { WindowChrome } from './mock-calendar-preview'

export function MockWritingStudio() {
  const cardBg = useColorModeValue('white', 'gray.800')
  const chromeBg = useColorModeValue('gray.50', 'gray.900')
  const border = useColorModeValue('gray.200', 'gray.700')
  const label = useColorModeValue('gray.500', 'gray.400')
  const title = useColorModeValue('gray.800', 'gray.100')
  const accent = useColorModeValue('pink.500', 'pink.400')
  const aiBg = useColorModeValue('pink.50', 'rgba(236,72,153,0.1)')
  const toolbarBg = useColorModeValue('gray.50', 'gray.700')
  const cursorColor = useColorModeValue('pink.400', 'pink.300')

  return (
    <Box border="1px" borderColor={border} borderRadius="xl" overflow="hidden" shadow="lg" w="full">
      <WindowChrome chromeBg={chromeBg} border={border} label={label} title="AI Writing Studio" />

      <Box bg={cardBg}>
        {/* Toolbar */}
        <HStack px={3} py={1.5} spacing={1} borderBottom="1px" borderColor={border} bg={toolbarBg}>
          {[Undo, Redo, Bold, Italic, List, AlignLeft].map((IconComp, i) => (
            <Flex key={i} w={6} h={6} align="center" justify="center" borderRadius="md" cursor="pointer">
              <Icon as={IconComp} boxSize={3.5} color={label} />
            </Flex>
          ))}
          <Box flex={1} />
          <HStack spacing={1} bg={aiBg} px={2} py={1} borderRadius="md">
            <Icon as={Sparkles} boxSize={3} color={accent} />
            <Text fontSize="9px" fontWeight="semibold" color={accent}>AI Assist</Text>
          </HStack>
        </HStack>

        {/* Editor content */}
        <VStack align="stretch" spacing={0} p={4}>
          <Text fontSize="lg" fontWeight="bold" color={title} fontFamily="heading" mb={2}>
            10 Lessons I Learned Growing to 100K
          </Text>

          <VStack align="stretch" spacing={2}>
            <Text fontSize="xs" color={title} lineHeight="tall">
              Building an audience isn&rsquo;t about going viral. It&rsquo;s about showing up
              consistently with content that resonates. Here&rsquo;s what I wish I knew when I started.
            </Text>

            <Text fontSize="xs" fontWeight="semibold" color={title}>
              1. Consistency beats perfection
            </Text>
            <Text fontSize="xs" color={label} lineHeight="tall">
              The creators who grow fastest aren&rsquo;t the most talented — they&rsquo;re the most
              reliable. Post on a schedule your audience can depend on.
            </Text>

            {/* AI suggestion block */}
            <Box bg={aiBg} borderRadius="lg" p={3} borderLeft="2px solid" borderLeftColor={accent}>
              <HStack spacing={1.5} mb={1.5}>
                <Icon as={Sparkles} boxSize={3} color={accent} />
                <Text fontSize="9px" fontWeight="semibold" color={accent}>AI Suggestion</Text>
              </HStack>
              <Text fontSize="xs" color={title} lineHeight="tall" fontStyle="italic">
                2. Engage before you create — spend 15 minutes in your community before writing. It
                sharpens your instinct for what your audience actually wants.
              </Text>
            </Box>

            {/* Blinking cursor line */}
            <Flex align="center" gap={0}>
              <Box w="2px" h={4} bg={cursorColor} borderRadius="full" />
            </Flex>
          </VStack>
        </VStack>
      </Box>
    </Box>
  )
}
