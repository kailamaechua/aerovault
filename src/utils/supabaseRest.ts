
import { supabase } from '@/lib/supabaseClient'

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string).replace(/\/+$/, '')
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export interface SupabaseResult<T> {
    ok: boolean
    data: T | null
}

export async function supabaseRest<T>(
    path: string,
    init?: RequestInit
): Promise<SupabaseResult<T>> {

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        console.error('Supabase environment variables are missing.')
        return { ok: false, data: null }
    }

    try {
        const { data: { session } } = await supabase.auth.getSession()

        const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
            ...init,
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${session?.access_token ?? SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json',
                ...(init?.headers ?? {}),
            },
        })

        if (!res.ok) {
            console.error('Supabase error:', await res.text())
            return { ok: false, data: null }
        }

        if (res.status === 204) {
            return { ok: true, data: null }
        }

        return {
            ok: true,
            data: await res.json() as T
        }

    } catch (error) {
        console.error('Request error:', error)
        return { ok: false, data: null }
    }
}
