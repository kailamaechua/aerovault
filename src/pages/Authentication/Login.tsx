import { Box, Flex, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { LuSparkles } from 'react-icons/lu'
import LoginForm from '@/components/Authentication/LoginForm'
import bgBlurImage from '@/assets/blue-blurred-background-with-defocused-light-effect_1017-36482.avif'

export default function Login() {
    return (
        <Flex
            minH="100dvh"
            w="100%"
            bg="#F0F9FF"
            direction={{ base: 'column', md: 'row' }}
        >
            {/* Wala nga Bahin: Full-Height Blue Blurred Background Panel */}
            <Box
                display={{ base: 'none', md: 'flex' }}
                flex={{ md: '0 0 54%', lg: '0 0 58%' }}
                minH="100dvh"
                position="relative"
                overflow="hidden"
                bg="#075985"
                color="white"
                p={{ md: 10, lg: 14 }}
            >
                <Box
                    position="absolute"
                    inset="0"
                    backgroundImage={`url(${bgBlurImage})`}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    pointerEvents="none"
                />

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

                    <Box h="2" />
                </Stack>
            </Box>

            {/* Tuo nga Bahin: Clean Centered White Card */}
            <Flex
                flex="1"
                minH="100dvh"
                align="center"
                justify="center"
                bg="#F0F9FF"
                p={{ base: 5, sm: 8, md: 10 }}
            >
                <Box w="100%" maxW="430px">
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

                    <Box
                        bg="white"
                        border="1px solid #BAE6FD"
                        borderRadius="2xl"
                        p={{ base: 6, sm: 8 }}
                        boxShadow="0 16px 36px rgba(12, 74, 110, 0.1)"
                    >
                        <LoginForm />
                    </Box>
                </Box>
            </Flex>
        </Flex>
    )
}