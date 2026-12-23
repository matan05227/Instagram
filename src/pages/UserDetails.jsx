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
  return (
    <section className="user-details">
      <header className="profile-header">
        <div className="profile-avatar-wrap">
          <img className="profile-avatar" src={demoUser.imgUrl} alt={demoUser.fullname} />
        </div>

        <div className="profile-info">
          <div className="profile-title-row">
            <h1>{demoUser.username}</h1>
            <button type="button">Edit profile</button>
          </div>

          <div className="profile-stats">
            <span><strong>{demoPosts.length}</strong> posts</span>
            <span><strong>1,240</strong> followers</span>
            <span><strong>318</strong> following</span>
          </div>

          <div className="profile-bio">
            <strong>{demoUser.fullname}</strong>
            <p>Designing, building and sharing ideas.</p>
            <a href="#profile">example.com</a>
          </div>
        </div>
      </header>

      <nav className="profile-tabs" aria-label="Profile sections">
        <button type="button" className="active">Posts</button>
        <button type="button">Saved</button>
        <button type="button">Tagged</button>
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