
import { useEffect, useState } from 'react'
import { USER_TABLE, type AppUser, type UserFormValues } from '@/types/user'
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

            if (ok && Array.isArray(data)) {
                setUsers(sortByFullName(data))
            } else {
                setUsers([])
            }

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

        const { ok, data } = await supabaseRest<AppUser[]>(USER_TABLE, {
            method: 'POST',
            headers: { Prefer: 'return=representation' },
            body: JSON.stringify(values),
        })

        if (ok) {
            const next = data?.[0]
            if (next) {
                setUsers((prev) => sortByFullName([...prev, next]))
            }
        }

        notifyTransaction(ok, 'User added', 'Failed to add user')
    }

    return { users, loading, addUser }
}
