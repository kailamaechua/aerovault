
import { Box, Button, Flex, HStack, Stack, Text } from '@chakra-ui/react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
    LuLayoutDashboard,
    LuUsers,
    LuUserRound,
    LuShieldCheck,
    LuLogOut,
} from 'react-icons/lu'
import { supabase } from '@/lib/supabaseClient'

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/dashboard', icon: LuLayoutDashboard },
    { label: 'Employees', path: '/employees', icon: LuUsers },
    { label: 'Users', path: '/users', icon: LuUserRound },
]

export default function Header() {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.error('Logout error:', error.message)
            return
        }

        navigate('/login', { replace: true })
    }

    return (
        <Box
            as='aside'
            w={{ base: '100%', lg: '250px' }}
            minH={{ base: 'auto', lg: '100vh' }}
            bg='white'
            borderRightWidth={{ base: '0', lg: '1px' }}
            borderBottomWidth={{ base: '1px', lg: '0' }}
            borderColor='#BAE6FD'
            p={5}
            display='flex'
            flexDirection='column'
        >
            <HStack gap={3} mb={8}>
                <Flex
                    w='42px'
                    h='42px'
                    bg='#075985'
                    color='white'
                    borderRadius='lg'
                    align='center'
                    justify='center'
                >
                    <LuShieldCheck size={23} />
                </Flex>

                <Stack gap={0}>
                    <Text fontSize='lg' fontWeight='bold' color='#075985'>
                        AEROVAULT
                    </Text>
                    <Text fontSize='xs' color='#64748B'>
                        Secure Workspace
                    </Text>
                </Stack>
            </HStack>

            <Text
                fontSize='xs'
                fontWeight='bold'
                color='#64748B'
                mb={3}
                letterSpacing='1px'
            >
                NAVIGATION
            </Text>

            <Stack
                direction={{ base: 'row', lg: 'column' }}
                gap={2}
                flexWrap='wrap'
            >
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.path
                    const Icon = item.icon

                    return (
                        <Button
                            key={item.path}
                            justifyContent='flex-start'
                            w={{ base: 'auto', lg: '100%' }}
                            flex={{ base: '1', lg: 'initial' }}
                            size='md'
                            bg={isActive ? '#075985' : 'transparent'}
                            color={isActive ? 'white' : '#0C4A6E'}
                            _hover={{
                                bg: isActive ? '#075985' : '#E0F2FE',
                            }}
                            onClick={() => navigate(item.path)}
                        >
                            <Icon size={18} />
                            {item.label}
                        </Button>
                    )
                })}
            </Stack>

            <Box
                mt={{ base: 5, lg: 'auto' }}
                bg='#F0F9FF'
                borderWidth='1px'
                borderColor='#BAE6FD'
                borderRadius='lg'
                p={3}
            >
                <Text fontSize='xs' color='#075985' fontWeight='bold'>
                    SECURE SESSION
                </Text>

                <Text fontSize='xs' color='#64748B' mb={3}>
                    Your account is authenticated.
                </Text>

                <Button
                    w='100%'
                    size='sm'
                    bg='white'
                    color='#B91C1C'
                    borderWidth='1px'
                    borderColor='#FECACA'
                    _hover={{ bg: '#FEF2F2' }}
                    onClick={handleLogout}
                >
                    <LuLogOut />
                    Log out
                </Button>
            </Box>

            <Text
                fontSize='xs'
                color='#94A3B8'
                textAlign='center'
                mt={4}
            >
                AEROVAULT © 2026
            </Text>
        </Box>
    )
}
