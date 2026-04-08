import { Box, VStack, Flex, Heading, Text, SimpleGrid, useColorModeValue } from '@chakra-ui/react'
import { platforms } from './platform-icons'

export function IntegrationsSection() {
  const subtext = useColorModeValue('gray.500', 'gray.400')
  const overline = useColorModeValue('gray.400', 'gray.500')
  const tileBg = useColorModeValue('gray.50', 'gray.800')
  const tileBorder = useColorModeValue('gray.100', 'gray.700')
  const tileText = useColorModeValue('gray.600', 'gray.300')
  const isDark = useColorModeValue(false, true)

  return (
    <Box as="section" py={{ base: 20, md: 32 }}>
      <Box maxW="5xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <VStack spacing={{ base: 12, md: 16 }} align="stretch">
          <VStack spacing={4} align="center" textAlign="center">
            <Text
              fontSize="xs"
              fontWeight="semibold"
              textTransform="uppercase"
              letterSpacing="widest"
              color={overline}
            >
              Integrations
            </Text>
            <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="700">
              Publish everywhere at once
            </Heading>
            <Text fontSize={{ base: 'md', md: 'lg' }} color={subtext} maxW="xl">
              Connect every platform you use. Flowdesk formats and delivers your content — so you write once and reach
              everyone.
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 3, sm: 4, md: 6 }} spacing={4}>
            {platforms.map((platform) => {
              const color = isDark && platform.darkModeColor ? platform.darkModeColor : platform.brandColor

              return (
                <Flex
                  key={platform.name}
                  direction="column"
                  align="center"
                  gap={3}
                  py={6}
                  px={3}
                  bg={tileBg}
                  border="1px"
                  borderColor={tileBorder}
                  borderRadius="xl"
                  transition="border-color 0.2s, transform 0.2s"
                  _hover={{ borderColor: 'pink.300', transform: 'translateY(-2px)' }}
                >
                  {platform.icon(color)}
                  <Text fontSize="xs" fontWeight="medium" color={tileText}>
                    {platform.name}
                  </Text>
                </Flex>
              )
            })}
          </SimpleGrid>

          <Text fontSize="sm" color={subtext} textAlign="center">
            And more coming every month.
          </Text>
        </VStack>
      </Box>
    </Box>
  )
}
