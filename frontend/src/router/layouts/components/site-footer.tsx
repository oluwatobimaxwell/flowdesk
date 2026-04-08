import {
  Box, Flex, VStack, HStack, SimpleGrid, Text, IconButton, Icon, useColorModeValue,
} from '@chakra-ui/react'
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'
import { Logo } from '@/shared/components/logo'

interface FooterLink {
  label: string
  href: string
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

const columns: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Content Calendar', href: '#' },
      { label: 'AI Writing', href: '#' },
      { label: 'Publishing', href: '#' },
      { label: 'Analytics', href: '#' },
      { label: 'Pricing', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'API Docs', href: '#' },
      { label: 'Changelog', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
]

const socials = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
]

export function SiteFooter() {
  const border = useColorModeValue('gray.100', 'gray.800')
  const muted = useColorModeValue('gray.500', 'gray.400')
  const heading = useColorModeValue('gray.900', 'gray.50')

  return (
    <Box as="footer" borderTop="1px" borderColor={border}>
      <Box maxW="7xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        {/* ── Top: logo + link columns ──────────────────────────────── */}
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={{ base: 10, lg: 16 }}
          py={{ base: 12, md: 16 }}
        >
          <VStack align="start" spacing={4} maxW={{ lg: '260px' }} flexShrink={0}>
            <Logo />
            <Text fontSize="sm" color={muted} lineHeight="tall">
              The content workspace for modern creators. Plan, write, and publish — all from one beautiful desk.
            </Text>
            <HStack spacing={1} pt={1}>
              {socials.map((s) => (
                <IconButton
                  key={s.label}
                  as="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  icon={<Icon as={s.icon} boxSize={4} />}
                  variant="ghost"
                  size="sm"
                  color={muted}
                  _hover={{ color: 'pink.500' }}
                />
              ))}
            </HStack>
          </VStack>

          <SimpleGrid columns={{ base: 2, sm: 3 }} spacing={{ base: 8, md: 12 }} flex={1}>
            {columns.map((col) => (
              <VStack key={col.title} align="start" spacing={4}>
                <Text fontSize="sm" fontWeight="semibold" color={heading}>
                  {col.title}
                </Text>
                <VStack align="start" spacing={3}>
                  {col.links.map((link) => (
                    <Text
                      key={link.label}
                      as="a"
                      href={link.href}
                      fontSize="sm"
                      color={muted}
                      _hover={{ color: 'pink.500' }}
                      transition="color 0.15s"
                    >
                      {link.label}
                    </Text>
                  ))}
                </VStack>
              </VStack>
            ))}
          </SimpleGrid>
        </Flex>

        {/* ── Bottom bar ────────────────────────────────────────────── */}
        <Flex
          borderTop="1px"
          borderColor={border}
          py={6}
          align="center"
          justify="space-between"
          direction={{ base: 'column', sm: 'row' }}
          gap={4}
        >
          <Text fontSize="xs" color={muted}>
            &copy; {new Date().getFullYear()} flowdesk Inc. All rights reserved.
          </Text>

          <HStack spacing={6}>
            <Text as="a" href="#" fontSize="xs" color={muted} _hover={{ color: 'pink.500' }}>
              Terms
            </Text>
            <Text as="a" href="#" fontSize="xs" color={muted} _hover={{ color: 'pink.500' }}>
              Privacy
            </Text>
            <Text as="a" href="#" fontSize="xs" color={muted} _hover={{ color: 'pink.500' }}>
              Cookies
            </Text>
          </HStack>
        </Flex>
      </Box>
    </Box>
  )
}
