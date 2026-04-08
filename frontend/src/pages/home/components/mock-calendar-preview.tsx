import { Box, Flex, HStack, VStack, Text, Badge, SimpleGrid, useColorModeValue } from '@chakra-ui/react'

const days = [
  { day: 'Mon', date: '7', items: [
    { title: 'Spring reel', color: 'pink', status: 'published' },
    { title: 'Weekly digest', color: 'orange', status: 'published' },
  ]},
  { day: 'Tue', date: '8', items: [
    { title: 'Behind the scenes', color: 'purple', status: 'scheduled' },
  ]},
  { day: 'Wed', date: '9', items: [
    { title: 'Thought piece', color: 'blue', status: 'scheduled' },
    { title: '5 creator tips', color: 'gray', status: 'draft' },
  ]},
  { day: 'Thu', date: '10', items: [
    { title: 'Monthly Q&A', color: 'red', status: 'scheduled' },
  ]},
  { day: 'Fri', date: '11', items: [
    { title: '10 growth tips', color: 'green', status: 'scheduled' },
  ]},
]

export function MockCalendarPreview() {
  const cardBg = useColorModeValue('white', 'gray.800')
  const chromeBg = useColorModeValue('gray.50', 'gray.900')
  const border = useColorModeValue('gray.200', 'gray.700')
  const itemBg = useColorModeValue('gray.50', 'gray.700')
  const label = useColorModeValue('gray.500', 'gray.400')
  const title = useColorModeValue('gray.800', 'gray.100')

  return (
    <Box border="1px" borderColor={border} borderRadius="xl" overflow="hidden" shadow="lg" w="full">
      <WindowChrome chromeBg={chromeBg} border={border} label={label} title="Content Calendar" />
      <Box bg={cardBg} p={3}>
        <Text fontSize="xs" fontWeight="semibold" mb={2} color={title}>
          April 2026 — Week 15
        </Text>
        <SimpleGrid columns={5} spacing={1.5}>
          {days.map((col) => (
            <VStack key={col.day} spacing={1.5} align="stretch">
              <VStack spacing={0} align="center" pb={1} borderBottom="1px" borderColor={border}>
                <Text fontSize="9px" fontWeight="bold" color={label} textTransform="uppercase">
                  {col.day}
                </Text>
                <Text fontSize="xs" fontWeight="semibold" color={title}>{col.date}</Text>
              </VStack>
              {col.items.map((item, i) => (
                <Box key={i} bg={itemBg} borderRadius="md" p={1.5} borderLeft="2px solid" borderLeftColor={`${item.color}.400`}>
                  <Text fontSize="9px" fontWeight="semibold" color={title} noOfLines={1}>{item.title}</Text>
                  <Badge mt={0.5} colorScheme={item.status === 'published' ? 'green' : item.status === 'draft' ? 'gray' : 'pink'} fontSize="8px" variant="subtle">
                    {item.status}
                  </Badge>
                </Box>
              ))}
            </VStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}

interface WindowChromeProps {
  chromeBg: string
  border: string
  label: string
  title: string
}

export function WindowChrome({ chromeBg, border, label, title }: WindowChromeProps) {
  return (
    <Flex bg={chromeBg} px={3} py={2} borderBottom="1px" borderColor={border} align="center">
      <HStack spacing={1.5}>
        <Box w={2} h={2} borderRadius="full" bg="red.400" />
        <Box w={2} h={2} borderRadius="full" bg="yellow.400" />
        <Box w={2} h={2} borderRadius="full" bg="green.400" />
      </HStack>
      <Text flex={1} textAlign="center" fontSize="xs" color={label} fontWeight="medium">
        {title}
      </Text>
      <Box w="36px" />
    </Flex>
  )
}
