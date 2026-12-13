import { Link } from 'react-router-dom'

export function StoryPreview({ story }) {
    console.log('Story: ', story)

    return <article className="story-preview">
        <img src={story.imgUrl} />
        <p>{story.txt}</p>

    </article>
}