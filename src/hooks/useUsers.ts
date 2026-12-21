
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import {
    USER_TABLE,
    type AppUser,
    type UserFormValues
} from '@/types/user'
import { notifyTransaction } from '@/utils/notify'
import { supabaseRest } from '@/utils/supabaseRest'

const sortByFullName = (list: AppUser[]) =>
    [...list].sort((a, b) => a.full_name.localeCompare(b.full_name))

export function useUsers(
    isAdmin: boolean,
    userId: string | null,
    roleLoading: boolean
) {
    const [users, setUsers] = useState<AppUser[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        if (roleLoading || !userId) {
            setLoading(!roleLoading)
            return
        }

        const fetchUsers = async () => {
            const filter = isAdmin
                ? 'select=*&order=full_name.asc'
                : `select=*&id=eq.${userId}`

            const { ok, data } = await supabaseRest<AppUser[]>(
                `${USER_TABLE}?${filter}`
            )

            if (!active) return

            setUsers(ok && Array.isArray(data) ? sortByFullName(data) : [])
            setLoading(false)
        }

        setLoading(true)
        fetchUsers()

        return () => {
            active = false
        }
    }, [isAdmin, userId, roleLoading])

    const addUser = async (values: UserFormValues) => {
        if (!isAdmin) return

        const { data, error } = await supabase.functions.invoke(
            'create-user',
            { body: values }
        )

        if (error || !data?.success) {
            console.error('Create user error:', error || data?.error)
            notifyTransaction(false, 'User added', data?.error || 'Failed to create user')
            return
        }

        const newUser: AppUser = {
            id: data.userId,
            full_name: [
                values.f_name,
                values.m_name,
                values.l_name,
                values.ext_name,
            ].filter(Boolean).join(' '),
            email: values.email,
            is_admin: values.is_admin,
        }

        setUsers((prev) => sortByFullName([...prev, newUser]))
        notifyTransaction(true, 'User added', 'Failed to create user')
    }

    return { users, loading, addUser }
}
