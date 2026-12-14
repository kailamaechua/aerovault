
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { supabaseRest } from '@/utils/supabaseRest'

interface CurrentUser {
    id: string
    is_admin: boolean
}

export function useCurrentUser() {
    const [userId, setUserId] = useState<string | null>(null)
    const [isAdmin, setIsAdmin] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        const getUserRole = async () => {
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                if (active) setLoading(false)
                return
            }

            const { ok, data } = await supabaseRest<CurrentUser[]>(
                `ems-users?id=eq.${user.id}&select=id,is_admin`
            )

            if (active) {
                setUserId(user.id)
                setIsAdmin(ok && !!data?.[0]?.is_admin)
                setLoading(false)
            }
        }

        getUserRole()

        return () => {
            active = false
        }
    }, [])

    return { userId, isAdmin, loading }
}
