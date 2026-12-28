import { useEffect } from 'react'
import { Routes, Route } from 'react-router'
import { AboutUs, AboutTeam, AboutVision } from './pages/AboutUs'
import { StoryIndex } from './pages/StoryIndex.jsx'
import { AdminIndex } from './pages/AdminIndex.jsx'

import { StoryDetails } from './pages/StoryDetails'
import { UserDetails } from './pages/UserDetails'

import { AppSidebar } from './cmps/AppSidebar'
import { UserMsg } from './cmps/UserMsg.jsx'
import { LoginSignup, Login, Signup } from './pages/LoginSignup.jsx'
import { restoreSession } from './store/actions/user.actions'


export function RootCmp() {
    useEffect(() => {
        restoreSession()
    }, [])

    return (
        <div className="main-container">
            <AppSidebar />

            <main>
                <Routes>
                    <Route path="" element={<StoryIndex />} />
                    <Route path="about" element={<AboutUs />}>
                        <Route path="team" element={<AboutTeam />} />
                        <Route path="vision" element={<AboutVision />} />
                    </Route>
                    <Route path="story/:storyId" element={<StoryDetails />} />
                    <Route path="user/:id" element={<UserDetails />} />
                    <Route path="admin" element={<AdminIndex />} />
                    <Route path="auth" element={<LoginSignup />}>
                        <Route path="login" element={<Login />} />
                        <Route path="signup" element={<Signup />} />
                    </Route>
                </Routes>
            </main>
            <UserMsg />
            {/* <AppFooter /> */}
        </div>
    )
}


