import {
  Box, VStack, HStack, Flex, Text, Badge, SimpleGrid, Icon, useColorModeValue,
} from '@chakra-ui/react'
import { Calendar, BarChart2, PenLine, Share2, Settings } from 'lucide-react'

interface ContentItem {
  platform: string
  title: string
  status: 'published' | 'scheduled' | 'draft'
  colorScheme: string
}

interface DayColumn {
  day: string
  date: string
  items: ContentItem[]
}

const weekData: DayColumn[] = [
  { day: 'Mon', date: '7', items: [
    { platform: 'Instagram', title: 'Spring launch reel', status: 'published', colorScheme: 'pink' },
    { platform: 'Newsletter', title: 'Weekly digest', status: 'published', colorScheme: 'orange' },
  ] },
  { day: 'Tue', date: '8', items: [
    { platform: 'TikTok', title: 'Behind the scenes', status: 'scheduled', colorScheme: 'purple' },
  ] },
  { day: 'Wed', date: '9', items: [
    { platform: 'LinkedIn', title: 'Thought leadership', status: 'scheduled', colorScheme: 'blue' },
    { platform: 'X', title: '5 creator lessons', status: 'draft', colorScheme: 'gray' },
  ] },
  { day: 'Thu', date: '10', items: [
    { platform: 'YouTube', title: 'Monthly Q&A', status: 'scheduled', colorScheme: 'red' },
  ] },
  { day: 'Fri', date: '11', items: [
    { platform: 'Blog', title: '10 tips to grow', status: 'scheduled', colorScheme: 'green' },
  ] },
]

const statusColor = (s: string) => (s === 'published' ? 'green' : s === 'draft' ? 'gray' : 'pink')

export function MockCalendar() {
  const cardBg = useColorModeValue('white', 'gray.800')
  const chromeBg = useColorModeValue('gray.50', 'gray.900')
  const border = useColorModeValue('gray.200', 'gray.700')
  const itemBg = useColorModeValue('gray.50', 'gray.700')
  const label = useColorModeValue('gray.500', 'gray.400')
  const active = useColorModeValue('pink.500', 'pink.400')
  const title = useColorModeValue('gray.800', 'gray.100')

  return (
    <Box border="1px" borderColor={border} borderRadius="2xl" overflow="hidden" shadow="xl">
      {/* Window chrome */}
      <Flex bg={chromeBg} px={4} py={2.5} borderBottom="1px" borderColor={border} align="center">
        <HStack spacing={1.5}>
          <Box w={2.5} h={2.5} borderRadius="full" bg="red.400" />
          <Box w={2.5} h={2.5} borderRadius="full" bg="yellow.400" />
          <Box w={2.5} h={2.5} borderRadius="full" bg="green.400" />
        </HStack>
        <Text flex={1} textAlign="center" fontSize="xs" color={label} fontWeight="medium">
          flowdesk
        </Text>
        <Box w="44px" />
      </Flex>

      <HStack spacing={0} align="stretch">
        {/* App sidebar */}
        <VStack
          w="48px"
          py={4}
          spacing={5}
          align="center"
          borderRight="1px"
          borderColor={border}
          bg={chromeBg}
          display={{ base: 'none', lg: 'flex' }}
        >
          <Icon as={BarChart2} boxSize={4} color={label} />
          <Icon as={Calendar} boxSize={4} color={active} />
          <Icon as={PenLine} boxSize={4} color={label} />
          <Icon as={Share2} boxSize={4} color={label} />
          <Box flex={1} />
          <Icon as={Settings} boxSize={4} color={label} />
        </VStack>

        {/* Calendar area */}
        <Box flex={1} bg={cardBg} p={4}>
          <Text fontSize="sm" fontWeight="semibold" mb={3} color={title}>
            April 2026 — Week 15
          </Text>

          <SimpleGrid columns={5} spacing={2.5}>
            {weekData.map((col) => (
              <VStack key={col.day} spacing={2} align="stretch">
                <VStack spacing={0} align="center" pb={1.5} borderBottom="1px" borderColor={border}>
                  <Text fontSize="xs" fontWeight="bold" color={label} textTransform="uppercase" letterSpacing="wider">
                    {col.day}
                  </Text>
                  <Text fontSize="sm" fontWeight="semibold" color={title}>{col.date}</Text>
                </VStack>

                {col.items.map((item, i) => (
                  <Box key={i} bg={itemBg} borderRadius="md" p={2} borderLeft="3px solid" borderLeftColor={`${item.colorScheme}.400`}>
                    <Text fontSize="xs" fontWeight="semibold" color={title} noOfLines={1}>{item.platform}</Text>
                    <Text fontSize="xs" color={label} noOfLines={1} mt={0.5}>{item.title}</Text>
                    <Badge mt={1} colorScheme={statusColor(item.status)} fontSize="10px" variant="subtle">
                      {item.status}
                    </Badge>
                  </Box>
                ))}
              </VStack>
            ))}
          </SimpleGrid>
        </Box>
      </HStack>
    </Box>
  )
}
