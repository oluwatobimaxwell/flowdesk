import { Box, VStack, Text, useColorModeValue } from '@chakra-ui/react'

export function TestimonialSection() {
  const quoteColor = useColorModeValue('gray.800', 'gray.100')
  const attrColor = useColorModeValue('gray.500', 'gray.400')
  const accentColor = useColorModeValue('pink.200', 'pink.800')

  return (
    <Box as="section" py={{ base: 20, md: 32 }}>
      <Box maxW="4xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <VStack spacing={6} align="center" textAlign="center">
          <Text
            fontSize={{ base: '6xl', md: '8xl' }}
            fontFamily="heading"
            color={accentColor}
            lineHeight={1}
            userSelect="none"
            aria-hidden="true"
          >
            &ldquo;
          </Text>

          <Text
            fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }}
            fontFamily="heading"
            fontStyle="italic"
            fontWeight="400"
            lineHeight={1.4}
            color={quoteColor}
            mt={-4}
          >
            I used to dread content day. Now it&rsquo;s the most creative part of my week.
          </Text>

          <VStack spacing={1} pt={4}>
            <Text fontWeight="semibold" fontSize="md" color={quoteColor}>
              Maya Rodriguez
            </Text>
            <Text fontSize="sm" color={attrColor}>
              Creative Director & Content Creator · 850K followers
            </Text>
          </VStack>
        </VStack>
      </Box>
    </Box>
  )
}
