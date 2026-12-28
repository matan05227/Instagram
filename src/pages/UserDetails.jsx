import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

import { loadUser } from '../store/actions/user.actions'

const demoUser = {
  _id: 'demo-user',
  fullname: 'Demo User',
  username: 'demo_user',
  imgUrl: '/img/react.svg',
  score: 10000,
}

const demoPosts = [
  '/img/sunflowers.jpg',
  '/img/react.svg',
  '/img/vite.svg',
  '/img/sunflowers.jpg',
  '/img/react.svg',
  '/img/vite.svg',
  '/img/sunflowers.jpg',
  '/img/react.svg',
  '/img/vite.svg',
]

export function UserDetails() {
  const { id } = useParams()
  const watchedUser = useSelector(storeState => storeState.userModule.watchedUser)

  useEffect(() => {
    if (id !== demoUser._id) loadUser(id)
  }, [id])

  const profileUser = watchedUser?._id === id ? watchedUser : demoUser

  return (
    <section className="user-details">
      <header className="profile-header">
        <div className="profile-avatar-wrap">
          <img className="profile-avatar" src={profileUser.imgUrl} alt={profileUser.fullname} />
        </div>

        <div className="profile-info">
          <div className="profile-title-row">
            <h1>{profileUser.username}</h1>
            <button type="button">Edit profile</button>
          </div>

          <div className="profile-stats">
            <span><strong>{demoPosts.length}</strong> posts</span>
            <span><strong>1,240</strong> followers</span>
            <span><strong>318</strong> following</span>
          </div>

          <div className="profile-bio">
            <strong>{profileUser.fullname}</strong>
            <p>Designing, building and sharing ideas.</p>
            <a href="#profile">example.com</a>
          </div>
        </div>
      </header>

      <nav className="profile-tabs" aria-label="Profile sections">
        <button type="button" className="active" aria-label="Posts" title="Posts">
          <svg aria-label="פוסטים" className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
            <title>פוסטים</title>
            <rect height="6" rx="1" ry="1" width="4.667" x="3" y="1"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="16.333" y="1"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="9.667" y="1"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="3" y="9"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="16.333" y="9"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="9.667" y="9"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="3" y="17"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="16.333" y="17"></rect>
            <rect height="6" rx="1" ry="1" width="4.667" x="9.667" y="17"></rect>
          </svg>
        </button>
        <button type="button" aria-label="Saved" title="Saved">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <button type="button" aria-label="Tagged" title="Tagged">
          <svg aria-label="Tagged" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
            <title>Tagged</title>
            <path d="M14.5 10.419a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm2 0a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM12 16.003c3.511 0 6.555 1.99 8.13 4.906a1 1 0 0 1-1.76.95c-1.248-2.31-3.64-3.857-6.37-3.857S6.878 19.55 5.63 21.86a1 1 0 0 1-1.76-.951c1.575-2.915 4.618-4.906 8.13-4.906Z" fill="currentColor"></path>
          </svg>
        </button>
      </nav>

      <div className="profile-grid">
        {demoPosts.map((imgUrl, idx) =>
          <article className="profile-post" key={`${imgUrl}-${idx}`}>
            <img src={imgUrl} alt={`Demo post ${idx + 1}`} />
          </article>
        )}
      </div>
    </section>
  )
}
