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
  useColorModeValue,
} from '@chakra-ui/react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'
import { Path } from '@/router/paths'
import { ArrowLeft } from 'lucide-react'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { token } = useParams<{ token: string }>()
  const { confirmPasswordReset, error } = useAuth()

  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const mutedColor = useColorModeValue('gray.500', 'gray.400')
  const inputBg = useColorModeValue('gray.50', 'gray.900')
  const inputBorder = useColorModeValue('gray.200', 'gray.700')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await confirmPasswordReset(token || '', password)
      if (result.success) {
        navigate(Path.Login, { replace: true })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <VStack spacing={2} mb={8} align="start">
        <Heading as="h1" fontSize="2xl" fontWeight="700">
          Set a new password
        </Heading>
        <Text fontSize="sm" color={mutedColor}>
          Choose a strong password for your account.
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
              New password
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
            isLoading={loading}
            mt={2}
          >
            Reset password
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
