import { useState } from 'react'
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  Text,
  Alert,
  AlertIcon,
  AlertDescription,
  Link as ChakraLink,
  Flex,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'
import { Path } from '@/router/paths'
import { ArrowLeft, Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { sendPasswordResetEmail, error } = useAuth()

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const mutedColor = useColorModeValue('gray.500', 'gray.400')
  const linkColor = useColorModeValue('pink.500', 'pink.400')
  const inputBg = useColorModeValue('gray.50', 'gray.900')
  const inputBorder = useColorModeValue('gray.200', 'gray.700')
  const successBg = useColorModeValue('green.50', 'rgba(72,187,120,0.1)')
  const successBorder = useColorModeValue('green.200', 'green.700')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await sendPasswordResetEmail(email)
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <VStack spacing={6} align="center" textAlign="center" py={4}>
        <Flex
          w={16}
          h={16}
          borderRadius="full"
          bg={useColorModeValue('pink.50', 'pink.900')}
          align="center"
          justify="center"
        >
          <Icon as={Mail} boxSize={7} color={linkColor} />
        </Flex>
        <VStack spacing={2}>
          <Heading as="h1" fontSize="2xl" fontWeight="700">
            Check your email
          </Heading>
          <Text fontSize="sm" color={mutedColor} maxW="xs">
            We sent a password reset link to{' '}
            <Text as="span" fontWeight="semibold" color={useColorModeValue('gray.700', 'gray.200')}>
              {email}
            </Text>
          </Text>
        </VStack>
        <Text fontSize="xs" color={mutedColor}>
          Didn&apos;t receive it?{' '}
          <ChakraLink color={linkColor} fontWeight="semibold" onClick={() => setSent(false)}>
            Try again
          </ChakraLink>
        </Text>
        <ChakraLink
          fontSize="sm"
          color={mutedColor}
          fontWeight="medium"
          onClick={() => navigate(Path.Login)}
          display="flex"
          alignItems="center"
          gap={1}
        >
          <ArrowLeft size={14} />
          Back to sign in
        </ChakraLink>
      </VStack>
    )
  }

  return (
    <Box>
      <VStack spacing={2} mb={8} align="start">
        <Heading as="h1" fontSize="2xl" fontWeight="700">
          Forgot your password?
        </Heading>
        <Text fontSize="sm" color={mutedColor}>
          No worries. Enter your email and we&apos;ll send you a reset link.
        </Text>
      </VStack>

      {error && (
        <Alert status="error" borderRadius="lg" mb={5} fontSize="sm">
          <AlertIcon />
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl isRequired>
            <FormLabel fontSize="sm" fontWeight="medium">
              Email
            </FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              size="lg"
              fontSize="sm"
              bg={inputBg}
              border="1px"
              borderColor={inputBorder}
              borderRadius="lg"
              _focus={{ borderColor: 'pink.400', boxShadow: '0 0 0 1px var(--chakra-colors-pink-400)' }}
            />
          </FormControl>

          <Button
            type="submit"
            colorScheme="pink"
            width="full"
            size="lg"
            fontSize="sm"
            fontWeight="semibold"
            borderRadius="lg"
            isLoading={loading}
            mt={2}
          >
            Send reset link
          </Button>
        </VStack>
      </form>

      <Flex justify="center" mt={6}>
        <ChakraLink
          fontSize="sm"
          color={mutedColor}
          fontWeight="medium"
          onClick={() => navigate(Path.Login)}
          display="flex"
          alignItems="center"
          gap={1}
        >
          <ArrowLeft size={14} />
          Back to sign in
        </ChakraLink>
      </Flex>
    </Box>
  )
}
