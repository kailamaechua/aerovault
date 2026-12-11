
import { useState, type FormEvent } from 'react'
import {
    Box,
    Button,
    Field,
    Heading,
    IconButton,
    Input,
    Stack,
    Text,
    HStack,
} from '@chakra-ui/react'
import { LuEye, LuEyeOff, LuLogIn, LuMail, LuLockKeyhole } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'

type LoginValues = {
    email: string
    password: string
}

export default function LoginForm() {
    const navigate = useNavigate()

    const [values, setValues] = useState<LoginValues>({
        email: '',
        password: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!values.email.trim() || !values.password) {
            setError('Please enter your email and password.')
            return
        }

        setLoading(true)
        setError('')

        const { error } = await supabase.auth.signInWithPassword({
            email: values.email.trim(),
            password: values.password,
        })

        setLoading(false)

        if (error) {
            setError('Invalid email or password.')
            console.error('Login error:', error.message)
            return
        }

        navigate('/dashboard', { replace: true })
    }

    return (
        <Box w="100%">
            <Stack gap={2} mb={8}>
                <Text
                    color="#0284C7"
                    fontSize="xs"
                    fontWeight="bold"
                    letterSpacing="0.18em"
                >
                    MEMBER SIGN IN
                </Text>

                <Heading fontSize="3xl" color="#0C4A6E">
                    Welcome back!
                </Heading>

                <Text color="#64748B" fontSize="sm">
                    Sign in to access your AEROVAULT workspace.
                </Text>
            </Stack>

            <Box
                as="form"
                onSubmit={handleSubmit}
            >
                <Stack gap={5}>
                    <Field.Root required>
                        <Field.Label color="#0C4A6E" fontWeight="semibold">
                            Email Address
                        </Field.Label>

                        <HStack
                            w="100%"
                            border="1px solid #BAE6FD"
                            borderRadius="lg"
                            px={3}
                            bg="#F8FCFF"
                            _focusWithin={{
                                borderColor: '#0284C7',
                                boxShadow: '0 0 0 1px #0284C7',
                            }}
                        >
                            <LuMail color="#64748B" />
                            <Input
                                type="email"
                                variant="outline"
                                border="none"
                                outline="none"
                                value={values.email}
                                onChange={(e) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        email: e.target.value,
                                    }))
                                }
                                placeholder="name@company.com"
                                autoComplete="email"
                                h="3.2rem"
                                _focus={{ boxShadow: 'none' }}
                            />
                        </HStack>
                    </Field.Root>

                    <Field.Root required>
                        <Field.Label color="#0C4A6E" fontWeight="semibold">
                            Password
                        </Field.Label>

                        <HStack
                            w="100%"
                            border="1px solid #BAE6FD"
                            borderRadius="lg"
                            px={3}
                            bg="#F8FCFF"
                            _focusWithin={{
                                borderColor: '#0284C7',
                                boxShadow: '0 0 0 1px #0284C7',
                            }}
                        >
                            <LuLockKeyhole color="#64748B" />
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                border="none"
                                value={values.password}
                                onChange={(e) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        password: e.target.value,
                                    }))
                                }
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                h="3.2rem"
                                _focus={{ boxShadow: 'none' }}
                            />

                            <IconButton
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                variant="ghost"
                                color="#075985"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? <LuEyeOff /> : <LuEye />}
                            </IconButton>
                        </HStack>
                    </Field.Root>

                    {error && (
                        <Text color="red.600" fontSize="sm">
                            {error}
                        </Text>
                    )}

                    <Button
                        type="submit"
                        w="100%"
                        h="3.3rem"
                        borderRadius="lg"
                        bgGradient="to-r"
                        gradientFrom="#0284C7"
                        gradientTo="#075985"
                        color="white"
                        fontWeight="semibold"
                        loading={loading}
                        disabled={loading}
                        _hover={{
                            opacity: 0.9,
                            transform: 'translateY(-1px)',
                        }}
                    >
                        Sign In <LuLogIn />
                    </Button>

                    <Text
                        textAlign="center"
                        fontSize="xs"
                        color="#94A3B8"
                        pt={2}
                    >
                        <LuLockKeyhole style={{ display: 'inline', marginRight: '5px' }} />
                        Authorized users only. Your session is protected.
                    </Text>
                </Stack>
            </Box>
        </Box>
    )
}
