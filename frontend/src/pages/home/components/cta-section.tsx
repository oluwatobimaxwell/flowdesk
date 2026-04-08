import { Box, VStack, Heading, Text, Button, useColorModeValue } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { Path } from '@/router/paths'
import { ArrowRight } from 'lucide-react'

interface CtaSectionProps {
  isAuthenticated: boolean
}

export function CtaSection({ isAuthenticated }: CtaSectionProps) {
  const bg = useColorModeValue('gray.900', 'gray.800')
  const accent = useColorModeValue('pink.400', 'pink.400')
  const glowOpacity = useColorModeValue(0.15, 0.06)

  return (
    <Box as="section" bg={bg} position="relative" overflow="hidden" py={{ base: 24, md: 32, lg: 40 }}>
      {/* Ambient glow */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        w={{ base: '300px', md: '600px' }}
        h={{ base: '300px', md: '400px' }}
        bg="pink.500"
        opacity={glowOpacity}
        borderRadius="full"
        filter="blur(120px)"
        pointerEvents="none"
      />

      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }} position="relative">
        <VStack spacing={6} align="center" textAlign="center">
          <Heading
            as="h2"
            fontSize={{ base: '4xl', md: '6xl', lg: '7xl' }}
            fontWeight="700"
            color="white"
            lineHeight={1}
          >
            Ready to create your{' '}
            <Text as="span" color={accent} fontStyle="italic">
              best
            </Text>{' '}
            work?
          </Heading>

          <Text fontSize={{ base: 'md', md: 'lg' }} color="gray.400" maxW="lg">
            Join thousands of creators who plan, write, and publish from one beautiful workspace.
          </Text>

          {isAuthenticated ? (
            <Button
              size="lg"
              colorScheme="pink"
              as={Link}
              to={Path.Dashboard}
              rightIcon={<ArrowRight size={16} />}
              mt={2}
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
              mt={2}
            >
              Get started — it&apos;s free
            </Button>
          )}

          <Text fontSize="xs" color="gray.500" fontWeight="medium">
            No credit card required · Free forever for individuals
          </Text>
        </VStack>
      </Box>
    </Box>
  )
}
