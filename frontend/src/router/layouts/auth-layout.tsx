import { Outlet, Link } from 'react-router-dom'
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  IconButton,
  Tooltip,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react'
import { Path } from '@/router/paths'
import { Logo } from '@/shared/components/logo'
import { ArrowLeft, Sun, Moon } from 'lucide-react'

export function AuthLayoutWrapper() {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const mutedColor = useColorModeValue('gray.400', 'gray.500')
  const formBg = useColorModeValue('white', 'gray.950')

  return (
    <Flex minH="100vh">
      {/* Left — Premium branding panel */}
      <Flex
        display={{ base: 'none', lg: 'flex' }}
        direction="column"
        justify="space-between"
        w="45%"
        bg="gray.900"
        position="relative"
        overflow="hidden"
        p={10}
      >
        {/* Ambient glow */}
        <Box
          position="absolute"
          bottom="-20%"
          left="-10%"
          w="500px"
          h="500px"
          bg="pink.500"
          opacity={0.08}
          borderRadius="full"
          filter="blur(120px)"
          pointerEvents="none"
        />

        <Box as={Link} to={Path.Home} _hover={{ opacity: 0.8 }} transition="opacity 0.15s">
          <Logo />
        </Box>

        <VStack spacing={6} align="start" maxW="md" position="relative">
          <Text
            fontSize="6xl"
            fontFamily="heading"
            color="pink.400"
            lineHeight={1}
            userSelect="none"
          >
            &ldquo;
          </Text>
          <Text
            fontSize="2xl"
            fontFamily="heading"
            fontStyle="italic"
            fontWeight="400"
            lineHeight={1.4}
            color="white"
            mt={-6}
          >
            The only workspace that keeps up with how fast I create. Planning, writing,
            publishing — it all just flows.
          </Text>
          <VStack spacing={1} align="start" pt={2}>
            <Text fontSize="sm" fontWeight="semibold" color="white">
              Alex Chen
            </Text>
            <Text fontSize="xs" color="gray.400">
              Content Creator · 1.2M followers
            </Text>
          </VStack>
        </VStack>

        <HStack spacing={6}>
          <Text fontSize="xs" color="gray.500">
            &copy; {new Date().getFullYear()} flowdesk
          </Text>
          <Text as={Link} to="/terms" fontSize="xs" color="gray.500" _hover={{ color: 'gray.300' }}>
            Terms
          </Text>
          <Text as={Link} to="/privacy" fontSize="xs" color="gray.500" _hover={{ color: 'gray.300' }}>
            Privacy
          </Text>
        </HStack>
      </Flex>

      {/* Right — Auth form area */}
      <Flex direction="column" flex={1} bg={formBg}>
        <Flex align="center" justify="space-between" px={{ base: 6, lg: 10 }} py={6}>
          <Box display={{ base: 'block', lg: 'none' }}>
            <Logo />
          </Box>
          <HStack ml={{ lg: 'auto' }} spacing={1}>
            <Tooltip label={isDark ? 'Light mode' : 'Dark mode'} fontSize="xs">
              <IconButton
                aria-label="Toggle color mode"
                variant="ghost"
                size="sm"
                onClick={toggleColorMode}
                icon={isDark ? <Sun size={16} /> : <Moon size={16} />}
              />
            </Tooltip>
            <Button
              variant="ghost"
              size="sm"
              as={Link}
              to={Path.Home}
              leftIcon={<ArrowLeft size={14} />}
              color={mutedColor}
              fontWeight="medium"
            >
              Home
            </Button>
          </HStack>
        </Flex>

        <Flex flex={1} align="center" justify="center" px={6} pb={10}>
          <Box w="full" maxW="400px">
            <Outlet />
          </Box>
        </Flex>

        {/* Mobile footer */}
        <HStack
          display={{ base: 'flex', lg: 'none' }}
          spacing={6}
          justify="center"
          py={6}
          borderTop="1px"
          borderColor={useColorModeValue('gray.100', 'gray.800')}
        >
          <Text as={Link} to="/terms" fontSize="xs" color={mutedColor} _hover={{ color: 'pink.500' }}>
            Terms
          </Text>
          <Text as={Link} to="/privacy" fontSize="xs" color={mutedColor} _hover={{ color: 'pink.500' }}>
            Privacy
          </Text>
          <Text as={Link} to="/support" fontSize="xs" color={mutedColor} _hover={{ color: 'pink.500' }}>
            Support
          </Text>
        </HStack>
      </Flex>
    </Flex>
  )
}
