import { storageService } from '../async-storage.service'
import { getRandomIntInclusive, loadFromStorage, makeId, makeLorem, saveToStorage } from '../util.service'
import { userService } from '../user'

const STORAGE_KEY = 'story'

_createStories()

export const storyService = {
    query,
    getById,
    save,
    remove,
    addStoryMsg
}
window.cs = storyService


async function query(filterBy = { txt: '', }) {
    var stories = await storageService.query(STORAGE_KEY)
    const { txt, sortField, sortDir } = filterBy

    if (txt) {
        const regex = new RegExp(filterBy.txt, 'i')
        stories = stories.filter(story => regex.test(story.vendor) || regex.test(story.description))
    }

    stories = stories.map(({ _id, txt, imgUrl, owner }) => ({ _id, txt, imgUrl, owner }))
    return stories
}

function getById(storyId) {
    return storageService.get(STORAGE_KEY, storyId)
}

async function remove(storyId) {
    // throw new Error('Nope')
    await storageService.remove(STORAGE_KEY, storyId)
}

async function save(story) {
    var savedStory
    if (story._id) {
        const storyToSave = {
            _id: story._id,
            txt: story.txt,
            imgUrl: story.imgUrl,
            owner: story.owner
        }
        savedStory = await storageService.put(STORAGE_KEY, storyToSave)
    } else {
        const storyToSave = {
            txt: story.txt,
            imgUrl: story.imgUrl,
            owner: story.owner
        }
        savedStory = await storageService.post(STORAGE_KEY, storyToSave)
    }
    return savedStory
}

async function addStoryMsg(storyId, txt) {
    // Later, this is all done by the backend
    const story = await getById(storyId)

    const msg = {
        id: makeId(),
        by: userService.getLoggedinUser(),
        txt
    }
    story.msgs.push(msg)
    await storageService.put(STORAGE_KEY, story)

    return msg
}

function _createStories() {
    let stories = loadFromStorage(STORAGE_KEY)
    if (!stories || !stories.length) {
        stories = []
        const imgUrls = ['https://www.parks.org.il/wp-content/themes/joomi/inc/imgp.php?src=https://static.parks.org.il/wp-content/uploads/2020/12/%D7%91%D7%A0%D7%99%D7%90%D7%A1-%D7%A8%D7%95%D7%97%D7%91-%D7%93%D7%95%D7%A8%D7%95%D7%9F-%D7%A0%D7%99%D7%A1%D7%99%D7%9D.jpg&width=397&height=265&co=8&q=60',
            'https://golden-lotus.co.il/wp-content/uploads/2021/03/waterfalls-for-GL.jpg',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS70yQQSPyW62nput6J2PsiDVWlsd8F5qtYOThFOEbRqXfNSdvuACt1jji6&s=10',
            'https://keshet-yonatan.co.il/wp-content/uploads/2022/01/WhatsApp-Image-2021-12-23-at-16.09.52-min.jpeg']
        for (let i = 0; i < 6; i++) {
            const imgUrl = imgUrls[getRandomIntInclusive(0, imgUrls.length - 1)]
            stories.push(_createStory(makeLorem(20), imgUrl))
        }
        saveToStorage(STORAGE_KEY, stories)
    }
}

function _createStory(txt, imgUrl) {
    const story = { txt, imgUrl }
    story._id = makeId()
    return story
}