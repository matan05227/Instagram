import { Outlet, useNavigate } from 'react-router'
import { NavLink } from 'react-router-dom'

import { useState } from 'react'

import { userService } from '../services/user'
import { login, signup } from '../store/actions/user.actions'
import { ImgUploader } from '../cmps/ImgUploader'

export function LoginSignup() {
    return (
        <div className="login-page">
            <nav>
                <NavLink to="login">Login</NavLink>
                <NavLink to="signup">Signup</NavLink>
            </nav>
            <Outlet/>
        </div>
    )
}

export function Login() {
    const [credentials, setCredentials] = useState({ username: '', password: '', fullname: '' })
    const [errorMsg, setErrorMsg] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const navigate = useNavigate()

    async function onLogin(ev = null) {
        if (ev) ev.preventDefault()

        const username = credentials.username.trim()
        if (!username || !credentials.password) return

        try {
            setErrorMsg('')
            setIsSubmitting(true)
            await login({ ...credentials, username })
            navigate('/')
        } catch {
            setErrorMsg('שם משתמש או סיסמה שגויים')
        } finally {
            setIsSubmitting(false)
        }
    }

    function handleChange(ev) {
        const field = ev.target.name
        const value = ev.target.value
        setCredentials({ ...credentials, [field]: value })
    }
    
    return (
        <form className="login-form" onSubmit={onLogin}>
            <input
                type="text"
                name="username"
                value={credentials.username}
                placeholder="שם משתמש"
                onChange={handleChange}
                autoComplete="username"
                required
            />
            <input
                type="password"
                name="password"
                value={credentials.password}
                placeholder="סיסמה"
                onChange={handleChange}
                autoComplete="current-password"
                required
            />
            {errorMsg && <p className="auth-error" role="alert">{errorMsg}</p>}
            <button disabled={isSubmitting}>
                {isSubmitting ? 'מתחבר...' : 'התחברות'}
            </button>
        </form>
    )
}

export function Signup() {
    const [credentials, setCredentials] = useState(userService.getEmptyUser())
    const [errorMsg, setErrorMsg] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    function clearState() {
        setCredentials({ username: '', password: '', fullname: '', imgUrl: '' })
    }

    function handleChange(ev) {
        const field = ev.target.name
        const value = ev.target.value
        setCredentials({ ...credentials, [field]: value })
    }
    
    async function onSignup(ev = null) {
        if (ev) ev.preventDefault()

        const username = credentials.username.trim()
        if (!username || !credentials.password || !credentials.fullname) return

        try {
            setErrorMsg('')
            setIsSubmitting(true)
            await signup({ ...credentials, username })
            clearState()
            navigate('/')
        } catch {
            setErrorMsg('לא ניתן להירשם. ייתכן שהשם משתמש כבר קיים.')
        } finally {
            setIsSubmitting(false)
        }
    }

    function onUploaded(imgUrl) {
        setCredentials({ ...credentials, imgUrl })
    }

    return (
        <form className="signup-form" onSubmit={onSignup}>
            <input
                type="text"
                name="fullname"
                value={credentials.fullname}
                placeholder="Fullname"
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="username"
                value={credentials.username}
                placeholder="Username"
                onChange={handleChange}
                required
            />
            <input
                type="password"
                name="password"
                value={credentials.password}
                placeholder="Password"
                onChange={handleChange}
                required
            />
            <ImgUploader onUploaded={onUploaded} />
            {errorMsg && <p className="auth-error" role="alert">{errorMsg}</p>}
            <button disabled={isSubmitting}>
                {isSubmitting ? 'נרשם...' : 'Signup'}
            </button>
        </form>
    )
}