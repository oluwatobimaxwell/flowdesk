import { Flex, HStack, Text, useColorModeValue } from '@chakra-ui/react'

interface LogoProps {
  size?: 'sm' | 'md'
  showWordmark?: boolean
}

export function Logo({ size = 'md', showWordmark = true }: LogoProps) {
  const dotBg = useColorModeValue('pink.500', 'pink.400')
  const markSize = size === 'sm' ? 5 : 7
  const markFontSize = size === 'sm' ? '2xs' : 'sm'
  const wordmarkSize = size === 'sm' ? 'sm' : 'lg'

  return (
    <HStack spacing={size === 'sm' ? 1.5 : 2.5} align="center">
      <Flex
        w={markSize}
        h={markSize}
        borderRadius="full"
        bg={dotBg}
        align="center"
        justify="center"
        flexShrink={0}
      >
        <Text
          color="white"
          fontSize={markFontSize}
          fontWeight="700"
          fontFamily="heading"
          fontStyle="italic"
          lineHeight={1}
        >
          f
        </Text>
      </Flex>

      {showWordmark && (
        <Text
          fontFamily="heading"
          fontWeight="700"
          fontSize={wordmarkSize}
          letterSpacing="-0.03em"
        >
          flowdesk
        </Text>
      )}
    </HStack>
  )
}
