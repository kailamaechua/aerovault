import { Box, Flex, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { LuSparkles } from 'react-icons/lu'
import LoginForm from '@/components/Authentication/LoginForm'
import bgBlurImage from '@/assets/blue-blurred-background-with-defocused-light-effect_1017-36482.avif'

export default function Login() {
    return (
        <Flex
            minH="100vh"
            w="100%"
            bg="#F0F9FF"
            direction={{ base: 'column', md: 'row' }}
        >
            {/* Wala nga Bahin: Full-Height Blue Blurred Background Panel */}
            <Box
                display={{ base: 'none', md: 'flex' }}
                flex={{ md: '0 0 54%', lg: '0 0 58%' }}
                minH="100vh"
                position="relative"
                overflow="hidden"
                bg="#075985"
                color="white"
                p={{ md: 10, lg: 14 }}
            >
                {/* Imong Gi-attach nga Blurred Blue Background Image (Chakra v3 Safe) */}
                <Box
                    position="absolute"
                    inset="0"
                    backgroundImage={`url(${bgBlurImage})`}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    pointerEvents="none"
                />

                {/* Subtle Blue Overlay para Klaro ang Text & Matches AEROVAULT Palette */}
                <Box
                    position="absolute"
                    inset="0"
                    bgGradient="to-br"
                    gradientFrom="#0284C7/55"
                    gradientTo="#0C4A6E/75"
                    pointerEvents="none"
                />

                <Stack
                    position="relative"
                    zIndex="1"
                    w="100%"
                    h="100%"
                    justify="space-between"
                >
                    {/* Top Brand Header */}
                    <HStack gap={3} align="center">
                        <Flex
                            boxSize="2.25rem"
                            bg="whiteAlpha.200"
                            border="1px solid"
                            borderColor="whiteAlpha.300"
                            borderRadius="lg"
                            align="center"
                            justify="center"
                        >
                            <LuSparkles size={17} />
                        </Flex>
                        <Heading
                            fontSize="md"
                            fontWeight="bold"
                            letterSpacing="0.04em"
                        >
                            AEROVAULT
                        </Heading>
                    </HStack>

                    {/* Center Welcome & Headline */}
                    <Stack gap={3} maxW="460px" my="auto">
                        <Heading
                            fontSize={{ md: '3xl', lg: '4xl' }}
                            fontWeight="extrabold"
                            letterSpacing="0.03em"
                            lineHeight="1.15"
                        >
                            WELCOME
                        </Heading>

                        <Text
                            fontSize={{ md: 'md', lg: 'lg' }}
                            fontWeight="bold"
                            letterSpacing="0.04em"
                            color="white"
                        >
                            PEOPLE RECORDS &amp; ACCESS VAULT
                        </Text>

                        <Text
                            color="whiteAlpha.900"
                            fontSize="sm"
                            lineHeight="1.75"
                            pt={1}
                        >
                            Manage employee profiles, role permissions, and
                            protected account records in one secure AEROVAULT
                            workspace built for reliable daily operations.
                        </Text>
                    </Stack>

                    {/* Spacer para Balanse ang Top-Center-Bottom Alignment */}
                    <Box h="2" />
                </Stack>
            </Box>

            {/* Tuo nga Bahin: Light Blue/White Panel + MEMBER SIGN IN + White Card */}
            <Flex
                flex="1"
                minH="100vh"
                align="center"
                justify="center"
                bg="#F0F9FF"
                p={{ base: 5, sm: 8, md: 10 }}
            >
                <Box w="100%" maxW="410px">
                    {/* Mobile Header */}
                    <HStack
                        display={{ base: 'flex', md: 'none' }}
                        gap={2.5}
                        mb={4}
                        align="center"
                    >
                        <Flex
                            boxSize="2rem"
                            bg="#0284C7"
                            color="white"
                            borderRadius="lg"
                            align="center"
                            justify="center"
                        >
                            <LuSparkles size={15} />
                        </Flex>
                        <Heading
                            fontSize="md"
                            fontWeight="bold"
                            color="#0C4A6E"
                        >
                            AEROVAULT
                        </Heading>
                    </HStack>

                    {/* MEMBER SIGN IN Heading sa Ibabaw sa Card */}
                    <Stack gap={1} mb={4}>
                        <Text
                            fontSize="2xs"
                            fontWeight="bold"
                            letterSpacing="0.15em"
                            color="#0284C7"
                        >
                            MEMBER SIGN IN
                        </Text>
                        <Heading
                            color="#0C4A6E"
                            fontSize="2xl"
                            fontWeight="bold"
                            lineHeight="1.2"
                        >
                            Welcome back
                        </Heading>
                        <Text color="#64748B" fontSize="xs">
                            Sign in with your account to open AEROVAULT.
                        </Text>
                    </Stack>

                    {/* Clean Bordered White Card */}
                    <Box
                        bg="white"
                        border="1px solid #BAE6FD"
                        borderRadius="2xl"
                        p={{ base: 6, sm: 7 }}
                        boxShadow="0 16px 36px rgba(12, 74, 110, 0.1)"
                    >
                        <LoginForm />
                    </Box>
                </Box>
            </Flex>
        </Flex>
    )
}