import { Link } from 'react-router-dom'

export function StoryPreview({ story }) {

    return <article className="story-preview">

        <p>{story.txt}</p>

    </article>
}