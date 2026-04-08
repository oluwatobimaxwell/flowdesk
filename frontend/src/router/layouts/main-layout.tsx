import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Path } from '@/router/paths'
import {
  Box,
  Flex,
  HStack,
  Text,
  Button,
  IconButton,
  Tooltip,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Avatar,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react'
import { LogOut, User, Settings, Sun, Moon } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { Logo } from '@/shared/components/logo'
import { SiteFooter } from './components/site-footer'

function getInitials(user: any): string {
  if (user?.displayName) {
    const parts = user.displayName.split(' ')
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase()
  }
  return user?.email?.[0]?.toUpperCase() || 'U'
}

export function MainLayout() {
  const { user, isAuthenticated, logout } = useAuth()
  const { colorMode, toggleColorMode } = useColorMode()
  const navigate = useNavigate()

  const isDark = colorMode === 'dark'
  const headerBg = useColorModeValue('rgba(255,255,255,0.85)', 'rgba(17,12,14,0.85)')
  const borderColor = useColorModeValue('gray.100', 'gray.800')
  const mutedColor = useColorModeValue('gray.500', 'gray.400')

  const handleLogout = () => {
    logout()
    navigate(Path.Login)
  }

  return (
    <Flex minH="100vh" direction="column" bg={useColorModeValue('white', 'gray.950')}>
      {/* ── Header ────────────────────────────────────────────────────── */}
      <Flex
        as="header"
        position="sticky"
        top={0}
        zIndex="sticky"
        w="full"
        h={16}

        bg={headerBg}
        backdropFilter="blur(12px)"
        align="center"
      >
        <Flex maxW="7xl" w="full" mx="auto" px={{ base: 4, sm: 6, lg: 8 }} align="center">
          <Box as={Link} to={Path.Home} _hover={{ opacity: 0.8 }} transition="opacity 0.15s">
            <Logo />
          </Box>

          <Box flex={1} />

          <HStack spacing={2}>
            <Tooltip label={isDark ? 'Light mode' : 'Dark mode'} fontSize="xs">
              <IconButton
                aria-label="Toggle color mode"
                variant="ghost"
                size="sm"
                onClick={toggleColorMode}
                icon={isDark ? <Sun size={16} /> : <Moon size={16} />}
              />
            </Tooltip>

            {isAuthenticated ? (
              <Menu>
                <MenuButton as={Button} variant="ghost" p={0} minW="auto" borderRadius="full">
                  <Avatar
                    size="sm"
                    name={user?.displayName || user?.email || 'U'}
                    getInitials={() => getInitials(user)}
                    bg="pink.500"
                    color="white"
                  />
                </MenuButton>
                <MenuList>
                  <Box px={3} py={2}>
                    <Text fontSize="sm" fontWeight="medium">
                      {user?.displayName || 'User'}
                    </Text>
                    <Text fontSize="xs" color={mutedColor}>
                      {user?.email}
                    </Text>
                  </Box>
                  <MenuDivider />
                  <MenuItem icon={<User size={14} />}>Profile</MenuItem>
                  <MenuItem icon={<Settings size={14} />}>Settings</MenuItem>
                  <MenuDivider />
                  <MenuItem icon={<LogOut size={14} />} onClick={handleLogout}>
                    Sign Out
                  </MenuItem>
                </MenuList>
              </Menu>
            ) : (
              <HStack spacing={2}>
                <Button variant="ghost" size="sm" as={Link} to={Path.Login}>
                  Sign in
                </Button>
                <Button size="sm" colorScheme="pink" as={Link} to={Path.Register}>
                  Get started
                </Button>
              </HStack>
            )}
          </HStack>
        </Flex>
      </Flex>

      {/* ── Main ──────────────────────────────────────────────────────── */}
      <Box as="main" flex={1}>
        <Outlet />
      </Box>

      <SiteFooter />
    </Flex>
  )
}
