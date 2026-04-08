import { Box, Flex, VStack, Heading, Text, Button, useColorModeValue } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { Path } from '@/router/paths'
import { ArrowRight } from 'lucide-react'
import { MockCalendar } from './mock-calendar'

interface HeroSectionProps {
  isAuthenticated: boolean
}

export function HeroSection({ isAuthenticated }: HeroSectionProps) {
  const subtext = useColorModeValue('gray.500', 'gray.400')
  const accent = useColorModeValue('pink.500', 'pink.400')
  const glowColor = useColorModeValue('pink.200', 'pink.500')
  const glowOpacity = useColorModeValue(0.45, 0.08)
  const fadeBg = useColorModeValue(
    'linear-gradient(to top, #ffffff, transparent)',
    'linear-gradient(to top, #110c0e, transparent)',
  )

  return (
    <Flex
      as="section"
      minH={{ base: 'auto', md: 'calc(85vh - 64px)' }}
      direction="column"
      position="relative"
      overflow="hidden"
    >
      {/* Ambient glow — centered between text and mock */}
      <Box
        position="absolute"
        top="18%"
        left="50%"
        transform="translateX(-50%)"
        w={{ base: '420px', lg: '700px' }}
        h={{ base: '420px', lg: '500px' }}
        bg={glowColor}
        opacity={glowOpacity}
        borderRadius="full"
        filter="blur(130px)"
        pointerEvents="none"
      />

      {/* ── Text content ──────────────────────────────────────────── */}
      <VStack
        flex={1}
        justify="center"
        spacing={{ base: 6, md: 6 }}
        align="center"
        textAlign="center"
        px={{ base: 4, sm: 6, lg: 8 }}
        position="relative"
      >
        <Heading
          as="h1"
          fontSize={{ base: '4xl', sm: '5xl', md: '6xl', lg: '7xl', xl: '8xl' }}
          fontWeight="700"
          lineHeight={1}
          maxW="5xl"
        >
          Where creators do&nbsp;their{' '}
          <Text as="span" color={accent} fontStyle="italic">
            best
          </Text>{' '}
          work
        </Heading>

        <Text
          fontSize={{ base: 'lg', md: 'xl' }}
          color={subtext}
          maxW="xl"
          lineHeight="tall"
        >
          Plan, write, and publish across every platform — from one beautiful workspace.
        </Text>

        {isAuthenticated ? (
          <Button
            size="lg"
            colorScheme="pink"
            as={Link}
            to={Path.Dashboard}
            rightIcon={<ArrowRight size={16} />}
          >
            Go to dashboard
          </Button>
        ) : (
          <Button
            size="lg"
            colorScheme="pink"
            as={Link}
            to={Path.Register}
            rightIcon={<ArrowRight size={16} />}
          >
            Get started
          </Button>
        )}
      </VStack>

      {/* ── Product mock — sits below text, no flex-grow ─────────── */}
      <Flex
        justify="center"
        mt={{ md: 0 }}
        px={{ base: 4, sm: 6, lg: 8 }}
        display={{ base: 'none', md: 'flex' }}
        position="relative"
      >
        <Box
          w="full"
          maxW="6xl"
          position="relative"
          overflow="hidden"
          borderRadius="2xl"
        >
          <MockCalendar />

          {/* Fade overlay — product extends beyond the fold */}
          <Box
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            h="30%"
            bg={fadeBg}
            pointerEvents="none"
          />
        </Box>
      </Flex>
    </Flex>
  )
}
