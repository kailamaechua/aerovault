
export const USER_TABLE = 'ems-users'

export interface AppUser {
    id: string
    full_name: string
    email: string
    is_admin: boolean
}

export interface UserFormValues {
    f_name: string
    m_name: string
    l_name: string
    ext_name: string
    email: string
    phone: string
    password: string
    is_admin: boolean
}

export const USER_FIELDS = [
    { key: 'f_name', label: 'First Name', required: true, placeholder: 'Juan' },
    { key: 'm_name', label: 'Middle Name', required: false, placeholder: 'Santos' },
    { key: 'l_name', label: 'Last Name', required: true, placeholder: 'Dela Cruz' },
    { key: 'ext_name', label: 'Extension Name', required: false, placeholder: 'Jr.' },
    { key: 'email', label: 'Email', required: true, type: 'email', placeholder: 'user@company.com' },
    { key: 'phone', label: 'Phone', required: true, type: 'tel', placeholder: '09171234567' },
    { key: 'password', label: 'Temporary Password', required: true, type: 'password', placeholder: 'At least 8 characters' },
]

export const EMPTY_USER_FORM: UserFormValues = {
    f_name: '',
    m_name: '',
    l_name: '',
    ext_name: '',
    email: '',
    phone: '',
    password: '',
    is_admin: false,
}
