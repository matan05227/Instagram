import { useState } from 'react'
import { useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'
import { addStory } from '../store/actions/story.actions'
import { uploadService } from '../services/upload.service'
import { userService } from '../services/user'
import { logout } from '../store/actions/user.actions'

export function AppSidebar() {
	const [isCreateOpen, setIsCreateOpen] = useState(false)
	const [imgUrl, setImgUrl] = useState('')
	const [txt, setTxt] = useState('')
	const [isUploading, setIsUploading] = useState(false)
	const [isSharing, setIsSharing] = useState(false)
	const user = useSelector(storeState => storeState.userModule.user)
	const navigate = useNavigate()

	function closeCreateModal() {
		setIsCreateOpen(false)
		setImgUrl('')
		setTxt('')
	}

	async function onUpload(ev) {
		const file = ev.target.files?.[0]
		if (!file) return

		try {
			setIsUploading(true)
			const imgData = await uploadService.uploadImg(ev)
			setImgUrl(imgData.secure_url)
		} catch (err) {
			showErrorMsg('Cannot upload image')
		} finally {
			setIsUploading(false)
		}
	}

	async function onShareStory(ev) {
		ev.preventDefault()
		if (!imgUrl || isSharing) return

		try {
			setIsSharing(true)
			const owner = userService.getLoggedinUser()
			await addStory({ txt, imgUrl, owner })
			showSuccessMsg('Story added')
			closeCreateModal()
		} catch (err) {
			showErrorMsg('Cannot add story')
		} finally {
			setIsSharing(false)
		}
	}

	async function onLogout() {
		try {
			await logout()
			showSuccessMsg('Logged out')
		} catch {
			showErrorMsg('Cannot logout')
		}
	}

	function onCreate() {
		if (!user) {
			navigate('/auth/login')
			return
		}
		setIsCreateOpen(true)
	}

	return (
		<div className="app-sidebar full">
			<nav>
				<NavLink to="/" className="logo sidebar-link">
					<svg aria-label="אינסטגרם" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><title>אינסטגרם</title><path d="M12 2.982c2.937 0 3.285.011 4.445.064a6.087 6.087 0 0 1 2.042.379 3.408 3.408 0 0 1 1.265.823 3.408 3.408 0 0 1 .823 1.265 6.087 6.087 0 0 1 .379 2.042c.053 1.16.064 1.508.064 4.445s-.011 3.285-.064 4.445a6.087 6.087 0 0 1-.379 2.042 3.643 3.643 0 0 1-2.088 2.088 6.087 6.087 0 0 1-2.042.379c-1.16.053-1.508.064-4.445.064s-3.285-.011-4.445-.064a6.087 6.087 0 0 1-2.043-.379 3.408 3.408 0 0 1-1.264-.823 3.408 3.408 0 0 1-.823-1.265 6.087 6.087 0 0 1-.379-2.042c-.053-1.16-.064-1.508-.064-4.445s.011-3.285.064-4.445a6.087 6.087 0 0 1 .379-2.042 3.408 3.408 0 0 1 .823-1.265 3.408 3.408 0 0 1 1.265-.823 6.087 6.087 0 0 1 2.042-.379c1.16-.053 1.508-.064 4.445-.064M12 1c-2.987 0-3.362.013-4.535.066a8.074 8.074 0 0 0-2.67.511 5.392 5.392 0 0 0-1.949 1.27 5.392 5.392 0 0 0-1.269 1.948 8.074 8.074 0 0 0-.51 2.67C1.012 8.638 1 9.013 1 12s.013 3.362.066 4.535a8.074 8.074 0 0 0 .511 2.67 5.392 5.392 0 0 0 1.27 1.949 5.392 5.392 0 0 0 1.948 1.269 8.074 8.074 0 0 0 2.67.51C8.638 22.988 9.013 23 12 23s3.362-.013 4.535-.066a8.074 8.074 0 0 0 2.67-.511 5.625 5.625 0 0 0 3.218-3.218 8.074 8.074 0 0 0 .51-2.67C22.988 15.362 23 14.987 23 12s-.013-3.362-.066-4.535a8.074 8.074 0 0 0-.511-2.67 5.392 5.392 0 0 0-1.27-1.949 5.392 5.392 0 0 0-1.948-1.269 8.074 8.074 0 0 0-2.67-.51C15.362 1.012 14.987 1 12 1Zm0 5.351A5.649 5.649 0 1 0 17.649 12 5.649 5.649 0 0 0 12 6.351Zm0 9.316A3.667 3.667 0 1 1 15.667 12 3.667 3.667 0 0 1 12 15.667Zm5.872-10.859a1.32 1.32 0 1 0 1.32 1.32 1.32 1.32 0 0 0-1.32-1.32Z"></path></svg>
					<span className="sidebar-label">Instagram</span>
				</NavLink>
				<NavLink to="/" className="sidebar-link">
					<svg aria-label="דף הבית" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><title>דף הבית</title><path d="m21.762 8.786-7-6.68a3.994 3.994 0 0 0-5.524 0l-7 6.681A4.017 4.017 0 0 0 1 11.68V19c0 2.206 1.794 4 4 4h3.005a1 1 0 0 0 1-1v-7.003a2.997 2.997 0 0 1 5.994 0V22a1 1 0 0 0 1 1H19c2.206 0 4-1.794 4-4v-7.32a4.02 4.02 0 0 0-1.238-2.894Z"></path></svg>
					<span className="sidebar-label">Home</span>
				</NavLink>
				<NavLink
					to={user ? `/user/${user._id}` : '/auth/login'}
					aria-label="פרופיל"
					className="sidebar-link"
				>
					<svg aria-hidden="true" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
						<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5.33 0-8 2.67-8 5.33V21h16v-1.67C20 16.67 17.33 14 12 14Z"></path>
					</svg>
					<span className="sidebar-label">{user ? 'Profile' : 'Log in'}</span>
				</NavLink>

				<button type="button" onClick={onCreate} aria-label="Create story" className="sidebar-link">
					<svg aria-label="פוסט חדש" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><title>פוסט חדש</title><path d="M21 11h-8V3a1 1 0 1 0-2 0v8H3a1 1 0 1 0 0 2h8v8a1 1 0 1 0 2 0v-8h8a1 1 0 1 0 0-2Z"></path></svg>
					<span className="sidebar-label">Create</span>
				</button>

				{user && (
					<button type="button" onClick={onLogout} className="sidebar-link">
						<span className="sidebar-icon">×</span>
						<span className="sidebar-label">Log out</span>
					</button>
				)}
			</nav>

			{isCreateOpen && (
				<div className="story-create-overlay" onClick={closeCreateModal}>
					<form
						className="story-create-modal"
						onSubmit={onShareStory}
						onClick={(ev) => ev.stopPropagation()}
					>
						<header className="story-create-header">
							<button type="button" onClick={closeCreateModal} aria-label="Close">×</button>
							<h2>Create new story</h2>
							<button
								type="submit"
								className="story-create-share"
								disabled={!imgUrl || isUploading || isSharing}
							>
								{isSharing ? 'Sharing...' : 'Share'}
							</button>
						</header>

						<div className="story-create-content">
							{imgUrl ? (
								<div className="story-create-preview">
									<img src={imgUrl} alt="Story preview" />
									<label>
										Change photo
										<input type="file" accept="image/*" onChange={onUpload} />
									</label>
								</div>
							) : (
								<label className="story-create-upload">
									<svg aria-hidden="true" fill="currentColor" height="68" viewBox="0 0 24 24" width="68">
										<path d="M21 11h-8V3a1 1 0 1 0-2 0v8H3a1 1 0 1 0 0 2h8v8a1 1 0 1 0 2 0v-8h8a1 1 0 1 0 0-2Z"></path>
									</svg>
									<strong>{isUploading ? 'Uploading...' : 'Choose a photo'}</strong>
									<span>Share a photo to your story</span>
									<input type="file" accept="image/*" onChange={onUpload} disabled={isUploading} />
								</label>
							)}

							<textarea
								value={txt}
								onChange={(ev) => setTxt(ev.target.value)}
								placeholder="Write a caption..."
								aria-label="Story caption"
							/>
						</div>
					</form>
				</div>
			)}
		</div>
	)
}
