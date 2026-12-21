
import { useEffect, useState, type FormEvent } from 'react'
import {
    Button, Checkbox, CloseButton, Dialog, Field,
    Input, Portal, Stack
} from '@chakra-ui/react'
import {
    EMPTY_USER_FORM,
    USER_FIELDS,
    type AppUser,
    type UserFormValues
} from '@/types/user'

interface UserFormDialogProps {
    open: boolean
    user: AppUser | null
    onClose: () => void
    onSubmit: (values: UserFormValues) => Promise<void>
}

type UserFieldKey = Exclude<keyof UserFormValues, 'is_admin'>

export default function UserFormDialog({
    open, user, onClose, onSubmit
}: UserFormDialogProps) {
    const [values, setValues] = useState<UserFormValues>(EMPTY_USER_FORM)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        setValues({
            ...EMPTY_USER_FORM,
            f_name: user?.full_name ?? '',
            email: user?.email ?? '',
            is_admin: user?.is_admin ?? false,
        })
    }, [user, open])

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            await onSubmit(values)
            onClose()
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(details) => {
                if (!details.open) onClose()
            }}
            placement="center"
            size="lg"
        >
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner px="1rem">
                    <Dialog.Content maxW="32rem" borderRadius="sm">
                        <form onSubmit={handleSubmit}>
                            <Dialog.Header>
                                <Dialog.Title fontSize="1.125rem">
                                    {user ? 'Update User' : 'Create User Account'}
                                </Dialog.Title>
                            </Dialog.Header>

                            <Dialog.Body>
                                <Stack gap="0.875rem">
                                    {USER_FIELDS.map((field) => {
                                        const key = field.key as UserFieldKey

                                        return (
                                            <Field.Root
                                                key={key}
                                                required={field.required}
                                            >
                                                <Field.Label fontSize="0.8125rem">
                                                    {field.label}
                                                </Field.Label>

                                                <Input
                                                    type={field.type ?? 'text'}
                                                    value={values[key]}
                                                    required={field.required}
                                                    onChange={(e) =>
                                                        setValues((prev) => ({
                                                            ...prev,
                                                            [key]: e.target.value,
                                                        }))
                                                    }
                                                    placeholder={field.placeholder}
                                                    h="2.5rem"
                                                    fontSize="0.875rem"
                                                />
                                            </Field.Root>
                                        )
                                    })}

                                    <Checkbox.Root
                                        checked={values.is_admin}
                                        onCheckedChange={(details) =>
                                            setValues((prev) => ({
                                                ...prev,
                                                is_admin: Boolean(details.checked),
                                            }))
                                        }
                                    >
                                        <Checkbox.HiddenInput />
                                        <Checkbox.Control />
                                        <Checkbox.Label fontSize="0.875rem">
                                            Admin
                                        </Checkbox.Label>
                                    </Checkbox.Root>
                                </Stack>
                            </Dialog.Body>

                            <Dialog.Footer gap="0.5rem">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={onClose}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    size="sm"
                                    loading={saving}
                                >
                                    {user ? 'Update' : 'Create Account'}
                                </Button>
                            </Dialog.Footer>

                            <Dialog.CloseTrigger asChild>
                                <CloseButton size="sm" />
                            </Dialog.CloseTrigger>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}
