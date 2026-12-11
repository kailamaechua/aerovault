
import { useEffect, useState } from 'react'
import { Box, Flex, Spinner } from '@chakra-ui/react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'
import Header from '@/components/Layout/Header'

export default function ProtectedLayout() {
    const [loading, setLoading] = useState(true)
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    useEffect(() => {
        let active = true

        const checkSession = async () => {
            const { data, error } = await supabase.auth.getSession()

            if (active) {
                setIsLoggedIn(!error && !!data.session)
                setLoading(false)
            }
        }

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                if (active) {
                    setIsLoggedIn(!!session)
                    setLoading(false)
                }
            }
        )

        checkSession()

        return () => {
            active = false
            subscription.unsubscribe()
        }
    }, [])

    if (loading) {
        return (
            <Flex minH='100vh' align='center' justify='center'>
                <Spinner size='lg' color='#075985' />
            </Flex>
        )
    }

    if (!isLoggedIn) {
        return <Navigate to='/login' replace />
    }

    return (
        <Flex direction={{ base: 'column', lg: 'row' }} minH='100vh' bg='#F0F9FF'>
            <Header />

            <Box
                as='main'
                flex='1'
                minW='0'
                p={{ base: 4, md: 6, xl: 8 }}
            >
                <Outlet />
            </Box>
        </Flex>
    )
}
