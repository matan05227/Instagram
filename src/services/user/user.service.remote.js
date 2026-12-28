import { httpService } from '../http.service'

const STORAGE_KEY_LOGGEDIN_USER = 'loggedinUser'

export const userService = {
	login,
	logout,
	signup,
	getUsers,
	getSession,
	getById,
	remove,
	update,
    getLoggedinUser,
    saveLoggedinUser,
}

function getUsers() {
	return httpService.get(`user`)
}

async function getById(userId) {
	const user = await httpService.get(`user/${userId}`)
	return user
}

function remove(userId) {
	return httpService.delete(`user/${userId}`)
}

async function update({ _id, score }) {
	const user = await httpService.put(`user/${_id}`, { _id, score })

	// When admin updates other user's details, do not update loggedinUser
    const loggedinUser = getLoggedinUser() // Might not work because its defined in the main service???
	if (loggedinUser?._id === user._id) saveLoggedinUser(user)

	return user
}

async function login(userCred) {
	try {
		const user = await httpService.post('auth/login', userCred)
		if (user) return saveLoggedinUser(user)
	} catch (err) {
		const legacyUser = _getLegacyLocalUser(userCred)
		if (!legacyUser) throw err

		const migratedUser = await signup({
			username: legacyUser.username,
			password: legacyUser.password,
			fullname: legacyUser.fullname,
			imgUrl: legacyUser.imgUrl
		})
		return migratedUser
	}
}

async function getSession() {
	const user = await httpService.get('auth/me')
	if (user) return saveLoggedinUser(user)
	removeLoggedinUser()
	return null
}

async function signup(userCred) {
	if (!userCred.imgUrl) userCred.imgUrl = 'https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png'
	userCred.score = 10000

    const user = await httpService.post('auth/signup', userCred)
	return saveLoggedinUser(user)
}

async function logout() {
	removeLoggedinUser()
	return await httpService.post('auth/logout')
}

function getLoggedinUser() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY_LOGGEDIN_USER))
	} catch {
		return null
	}
}

function saveLoggedinUser(user) {
	user = { 
        _id: user._id, 
		username: user.username,
        fullname: user.fullname, 
        imgUrl: user.imgUrl, 
        score: user.score, 
        isAdmin: user.isAdmin 
    }
	localStorage.setItem(STORAGE_KEY_LOGGEDIN_USER, JSON.stringify(user))
	return user
}

function removeLoggedinUser() {
	localStorage.removeItem(STORAGE_KEY_LOGGEDIN_USER)
}

function _getLegacyLocalUser({ username, password }) {
	try {
		const users = JSON.parse(localStorage.getItem('user')) || []
		return users.find(user =>
			user.username?.trim().toLowerCase() === username.trim().toLowerCase() &&
			user.password === password
		)
	} catch {
		return null
	}
}
