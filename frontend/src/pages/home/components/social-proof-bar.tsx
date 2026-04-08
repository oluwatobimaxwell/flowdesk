import { Box, SimpleGrid, VStack, Text, useColorModeValue } from '@chakra-ui/react'

interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '50K+', label: 'creators' },
  { value: '2M+', label: 'posts published' },
  { value: '12', label: 'platforms' },
  { value: '4.9 ★', label: 'average rating' },
]

export function SocialProofBar() {
  const muted = useColorModeValue('gray.500', 'gray.400')
  const border = useColorModeValue('gray.200', 'gray.800')

  return (
    <Box as="section" py={12} borderTop="1px" borderBottom="1px" borderColor={border}>
      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 8, md: 12 }}>
          {stats.map((stat) => (
            <VStack key={stat.label} spacing={0} textAlign="center">
              <Text fontWeight="bold" fontSize="xl">
                {stat.value}
              </Text>
              <Text fontSize="sm" color={muted}>
                {stat.label}
              </Text>
            </VStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}
