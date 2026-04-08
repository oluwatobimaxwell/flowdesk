import { Box, Flex, HStack, VStack, Text, Icon, Badge, useColorModeValue } from '@chakra-ui/react'
import { Check, Clock, Send } from 'lucide-react'
import { WindowChrome } from './mock-calendar-preview'

interface PlatformRow {
  name: string
  handle: string
  status: 'published' | 'scheduled' | 'ready'
  time?: string
  color: string
}

const platformRows: PlatformRow[] = [
  { name: 'Instagram', handle: '@flowcreator', status: 'published', time: '2m ago', color: '#E1306C' },
  { name: 'X (Twitter)', handle: '@flowcreator', status: 'published', time: '2m ago', color: '#1DA1F2' },
  { name: 'LinkedIn', handle: 'Flow Creator', status: 'scheduled', time: 'Today 3:00 PM', color: '#0A66C2' },
  { name: 'TikTok', handle: '@flowcreator', status: 'scheduled', time: 'Today 5:00 PM', color: '#00F2EA' },
  { name: 'YouTube', handle: 'Flow Creator', status: 'ready', color: '#FF0000' },
  { name: 'Newsletter', handle: '12,400 subscribers', status: 'ready', color: '#FF6719' },
]

const statusConfig = {
  published: { label: 'Published', colorScheme: 'green', icon: Check },
  scheduled: { label: 'Scheduled', colorScheme: 'pink', icon: Clock },
  ready: { label: 'Ready', colorScheme: 'blue', icon: Send },
}

export function MockPublishingDash() {
  const cardBg = useColorModeValue('white', 'gray.800')
  const chromeBg = useColorModeValue('gray.50', 'gray.900')
  const border = useColorModeValue('gray.200', 'gray.700')
  const label = useColorModeValue('gray.500', 'gray.400')
  const title = useColorModeValue('gray.800', 'gray.100')
  const rowHover = useColorModeValue('gray.50', 'gray.700')

  return (
    <Box border="1px" borderColor={border} borderRadius="xl" overflow="hidden" shadow="lg" w="full">
      <WindowChrome chromeBg={chromeBg} border={border} label={label} title="Publish" />

      <Box bg={cardBg}>
        {/* Post preview header */}
        <Flex px={4} py={3} borderBottom="1px" borderColor={border} align="center" gap={3}>
          <Box flex={1}>
            <Text fontSize="xs" fontWeight="semibold" color={title}>
              10 Lessons I Learned Growing to 100K
            </Text>
            <Text fontSize="9px" color={label} mt={0.5}>
              Blog post · 1,200 words · Last edited 5 min ago
            </Text>
          </Box>
          <Flex
            bg="pink.500"
            color="white"
            px={3}
            py={1.5}
            borderRadius="md"
            fontSize="xs"
            fontWeight="semibold"
            align="center"
            gap={1.5}
          >
            <Icon as={Send} boxSize={3} />
            Publish All
          </Flex>
        </Flex>

        {/* Platform rows */}
        <VStack spacing={0} align="stretch">
          {platformRows.map((row) => {
            const config = statusConfig[row.status]
            return (
              <Flex
                key={row.name}
                px={4}
                py={2.5}
                align="center"
                borderBottom="1px"
                borderColor={border}
                _hover={{ bg: rowHover }}
                transition="background 0.15s"
              >
                <Box w={2} h={2} borderRadius="full" bg={row.color} mr={3} flexShrink={0} />
                <Box flex={1} minW={0}>
                  <Text fontSize="xs" fontWeight="semibold" color={title}>{row.name}</Text>
                  <Text fontSize="9px" color={label}>{row.handle}</Text>
                </Box>
                {row.time && (
                  <Text fontSize="9px" color={label} mr={3} display={{ base: 'none', md: 'block' }}>
                    {row.time}
                  </Text>
                )}
                <HStack spacing={1}>
                  <Icon as={config.icon} boxSize={3} color={`${config.colorScheme}.400`} />
                  <Badge colorScheme={config.colorScheme} fontSize="8px" variant="subtle">
                    {config.label}
                  </Badge>
                </HStack>
              </Flex>
            )
          })}
        </VStack>
      </Box>
    </Box>
  )
}
