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
  Divider,
  HStack,
  useColorModeValue,
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'
import { Path } from '@/router/paths'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, error, isLoading } = useAuth()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const mutedColor = useColorModeValue('gray.500', 'gray.400')
  const linkColor = useColorModeValue('pink.500', 'pink.400')
  const inputBg = useColorModeValue('gray.50', 'gray.900')
  const inputBorder = useColorModeValue('gray.200', 'gray.700')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await register(email, password, displayName)
    if (result.success) {
      navigate(Path.Home, { replace: true })
    }
  }

  return (
    <Box>
      <VStack spacing={2} mb={8} align="start">
        <Heading as="h1" fontSize="2xl" fontWeight="700">
          Create your account
        </Heading>
        <Text fontSize="sm" color={mutedColor}>
          Start creating beautiful content in minutes.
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
          <FormControl>
            <FormLabel fontSize="sm" fontWeight="medium">
              Name
            </FormLabel>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              size="lg"
              fontSize="sm"
              bg={inputBg}
              border="1px"
              borderColor={inputBorder}
              borderRadius="lg"
              _focus={{ borderColor: 'pink.400', boxShadow: '0 0 0 1px var(--chakra-colors-pink-400)' }}
            />
          </FormControl>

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

          <FormControl isRequired>
            <FormLabel fontSize="sm" fontWeight="medium">
              Password
            </FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Choose a strong password"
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
            isLoading={isLoading}
            mt={2}
          >
            Create account
          </Button>
        </VStack>
      </form>

      <HStack my={6}>
        <Divider />
        <Text fontSize="xs" color={mutedColor} whiteSpace="nowrap" px={3}>
          or
        </Text>
        <Divider />
      </HStack>

      <Text fontSize="sm" color={mutedColor} textAlign="center">
        Already have an account?{' '}
        <ChakraLink color={linkColor} fontWeight="semibold" onClick={() => navigate(Path.Login)}>
          Sign in
        </ChakraLink>
      </Text>
    </Box>
  )
}
