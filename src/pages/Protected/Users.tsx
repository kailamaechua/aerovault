
import { useState } from 'react'
import { Alert, Button, HStack, Heading, Stack } from '@chakra-ui/react'
import { LuPlus, LuShieldAlert } from 'react-icons/lu'
import UserFormDialog from '@/components/dialogs/UserFormDialog'
import UserTable from '@/components/Users/UserTable'
import { useUsers } from '@/hooks/useUsers'
import { useCurrentUser } from '@/hooks/useCurrentUser'

export default function Users() {
    const { userId, isAdmin, loading: roleLoading } = useCurrentUser()
    const { users, addUser, loading } = useUsers(isAdmin, userId, roleLoading)
    const [dialogOpen, setDialogOpen] = useState(false)

    return (
        <Stack w='100%' gap='1.25rem'>
            <HStack justify='space-between' align='center' flexWrap='wrap' gap='0.75rem'>
                <Heading fontSize={{ base: '1.25rem', md: '1.5rem' }} fontWeight='600'>
                    Users
                </Heading>

                {!roleLoading && isAdmin && (
                    <Button size={{ base: 'xs', md: 'sm' }} onClick={() => setDialogOpen(true)}>
                        <LuPlus /> Add User
                    </Button>
                )}
            </HStack>

            {!roleLoading && !isAdmin && (
                <Alert.Root status='warning' variant='subtle' borderRadius='md'>
                    <Alert.Indicator>
                        <LuShieldAlert />
                    </Alert.Indicator>
                    <Alert.Content>
                        <Alert.Description>
                            Sensitive contact fields and edits are restricted.
                        </Alert.Description>
                    </Alert.Content>
                </Alert.Root>
            )}

            {!loading && (
                <UserTable users={users} />
            )}

            {dialogOpen && isAdmin && (
                <UserFormDialog
                    open={dialogOpen}
                    user={null}
                    onClose={() => setDialogOpen(false)}
                    onSubmit={addUser}
                />
            )}
        </Stack>
    )
}
