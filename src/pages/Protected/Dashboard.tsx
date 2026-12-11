
import { useEffect, useState } from 'react'
import { Box, Button, Flex, Grid, Heading, Stack, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import {
    LuUsers,
    LuUserRound,
    LuShieldCheck,
    LuLockKeyhole,
    LuArrowRight,
    LuBuilding2,
} from 'react-icons/lu'
import { supabase } from '@/lib/supabaseClient'

type RecentEmployee = {
    id: string
    f_name: string
    l_name: string
}

export default function Dashboard() {
    const navigate = useNavigate()

    const [employeeCount, setEmployeeCount] = useState(0)
    const [userCount, setUserCount] = useState(0)
    const [recentEmployees, setRecentEmployees] = useState<RecentEmployee[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadDashboard = async () => {
            const [employees, users, recent] = await Promise.all([
                supabase
                    .from('ems-employees')
                    .select('*', { count: 'exact', head: true }),

                supabase
                    .from('ems-users')
                    .select('*', { count: 'exact', head: true }),

                supabase
                    .from('ems-employees')
                    .select('id, f_name, l_name')
                    .order('created_at', { ascending: false })
                    .limit(5),
            ])

            if (employees.error) {
                console.error('Employee count error:', employees.error.message)
            } else {
                setEmployeeCount(employees.count ?? 0)
            }

            if (users.error) {
                console.error('User count error:', users.error.message)
            } else {
                setUserCount(users.count ?? 0)
            }

            if (recent.error) {
                console.error('Recent employees error:', recent.error.message)
            } else {
                setRecentEmployees(recent.data ?? [])
            }

            setLoading(false)
        }

        loadDashboard()
    }, [])

    return (
        <Stack gap={6} w='100%'>
            <Stack gap={1}>
                <Heading fontSize={{ base: 'xl', md: '2xl' }} color='#075985'>
                    Dashboard
                </Heading>
                <Text color='#64748B' fontSize='sm'>
                    Welcome to your AEROVAULT workspace.
                </Text>
            </Stack>

            <Grid
                templateColumns={{
                    base: '1fr',
                    xl: '1.2fr 1fr 1fr',
                }}
                gap={4}
            >
                <Box
                    bg='#075985'
                    color='white'
                    borderRadius='xl'
                    p={{ base: 5, md: 7 }}
                    minH='245px'
                    display='flex'
                    flexDirection='column'
                    justifyContent='space-between'
                    backgroundImage='linear-gradient(135deg, #075985, #0284C7)'
                >
                    <Box>
                        <Text
                            fontSize='xs'
                            fontWeight='bold'
                            color='#BAE6FD'
                            mb={3}
                        >
                            ✦ AEROVAULT WORKSPACE
                        </Text>

                        <Heading fontSize='2xl' mb={2}>
                            People & Access Hub
                        </Heading>

                        <Text fontSize='sm' color='#E0F2FE'>
                            Manage employee records, user roles, and secure
                            information in one place.
                        </Text>
                    </Box>

                    <Stack gap={2} mt={5}>
                        <Button
                            bg='white'
                            color='#075985'
                            _hover={{ bg: '#E0F2FE' }}
                            onClick={() => navigate('/employees')}
                        >
                            <LuUsers />
                            Manage Employees
                        </Button>

                        <Button
                            variant='outline'
                            borderColor='#BAE6FD'
                            color='white'
                            _hover={{ bg: '#0369A1' }}
                            onClick={() => navigate('/users')}
                        >
                            <LuUserRound />
                            Manage Users
                        </Button>
                    </Stack>
                </Box>

                <Box
                    bg='white'
                    borderWidth='1px'
                    borderColor='#BAE6FD'
                    borderRadius='xl'
                    p={5}
                    display='flex'
                    flexDirection='column'
                    justifyContent='space-between'
                >
                    <Flex justify='space-between' align='center'>
                        <Text fontSize='xs' fontWeight='bold' color='#075985'>
                            TOTAL EMPLOYEES
                        </Text>
                        <Box bg='#E0F2FE' p={2} borderRadius='lg' color='#0284C7'>
                            <LuUsers size={22} />
                        </Box>
                    </Flex>

                    <Heading fontSize='4xl' color='#075985'>
                        {loading ? '...' : employeeCount}
                    </Heading>

                    <Text fontSize='sm' color='#64748B'>
                        Registered employee records
                    </Text>
                </Box>

                <Box
                    bg='white'
                    borderWidth='1px'
                    borderColor='#BAE6FD'
                    borderRadius='xl'
                    p={5}
                    display='flex'
                    flexDirection='column'
                    justifyContent='space-between'
                >
                    <Flex justify='space-between' align='center'>
                        <Text fontSize='xs' fontWeight='bold' color='#075985'>
                            SYSTEM ACCOUNTS
                        </Text>
                        <Box bg='#E0F2FE' p={2} borderRadius='lg' color='#0284C7'>
                            <LuUserRound size={22} />
                        </Box>
                    </Flex>

                    <Heading fontSize='4xl' color='#075985'>
                        {loading ? '...' : userCount}
                    </Heading>

                    <Text fontSize='sm' color='#64748B'>
                        Registered user profiles
                    </Text>
                </Box>
            </Grid>

            <Grid
                templateColumns={{ base: '1fr', xl: '1fr 1.5fr' }}
                gap={4}
            >
                <Box
                    bg='white'
                    borderWidth='1px'
                    borderColor='#BAE6FD'
                    borderRadius='xl'
                    p={5}
                >
                    <Heading fontSize='md' color='#075985' mb={4}>
                        Protection Highlights
                    </Heading>

                    <Stack gap={4}>
                        <Flex gap={3} bg='#F0F9FF' p={3} borderRadius='lg'>
                            <LuShieldCheck size={21} color='#0284C7' />
                            <Box>
                                <Text fontWeight='semibold' fontSize='sm' color='#0C4A6E'>
                                    Authenticated Session Guard
                                </Text>
                                <Text fontSize='xs' color='#64748B'>
                                    Protected routes require an active login.
                                </Text>
                            </Box>
                        </Flex>

                        <Flex gap={3} bg='#F0F9FF' p={3} borderRadius='lg'>
                            <LuLockKeyhole size={21} color='#0284C7' />
                            <Box>
                                <Text fontWeight='semibold' fontSize='sm' color='#0C4A6E'>
                                    Role-Based Access Control
                                </Text>
                                <Text fontSize='xs' color='#64748B'>
                                    Database policies control access to records.
                                </Text>
                            </Box>
                        </Flex>

                        <Flex gap={3} bg='#F0F9FF' p={3} borderRadius='lg'>
                            <LuBuilding2 size={21} color='#0284C7' />
                            <Box>
                                <Text fontWeight='semibold' fontSize='sm' color='#0C4A6E'>
                                    Secure Employee Records
                                </Text>
                                <Text fontSize='xs' color='#64748B'>
                                    Employee information is managed through Supabase.
                                </Text>
                            </Box>
                        </Flex>
                    </Stack>
                </Box>

                <Box
                    bg='white'
                    borderWidth='1px'
                    borderColor='#BAE6FD'
                    borderRadius='xl'
                    p={5}
                >
                    <Flex justify='space-between' align='center' mb={4}>
                        <Heading fontSize='md' color='#075985'>
                            Recent Employee Directory
                        </Heading>

                        <Button
                            size='sm'
                            variant='plain'
                            color='#0284C7'
                            onClick={() => navigate('/employees')}
                        >
                            View all <LuArrowRight />
                        </Button>
                    </Flex>

                    {loading ? (
                        <Text color='#64748B' fontSize='sm'>
                            Loading employees...
                        </Text>
                    ) : recentEmployees.length === 0 ? (
                        <Text color='#64748B' fontSize='sm'>
                            No employee records found.
                        </Text>
                    ) : (
                        <Stack gap={3}>
                            {recentEmployees.map((employee) => (
                                <Flex
                                    key={employee.id}
                                    align='center'
                                    gap={3}
                                    bg='#F0F9FF'
                                    p={3}
                                    borderRadius='lg'
                                >
                                    <Flex
                                        w='40px'
                                        h='40px'
                                        flexShrink={0}
                                        borderRadius='full'
                                        bg='#0284C7'
                                        color='white'
                                        align='center'
                                        justify='center'
                                        fontWeight='bold'
                                    >
                                        {employee.f_name?.charAt(0).toUpperCase()}
                                    </Flex>

                                    <Box flex='1'>
                                        <Text fontWeight='semibold' color='#0C4A6E'>
                                            {employee.f_name} {employee.l_name}
                                        </Text>
                                        <Text fontSize='xs' color='#64748B'>
                                            Team Member
                                        </Text>
                                    </Box>

                                    <Text fontSize='xs' color='#0284C7' fontWeight='semibold'>
                                        Employee
                                    </Text>
                                </Flex>
                            ))}
                        </Stack>
                    )}
                </Box>
            </Grid>
        </Stack>
    )
}
