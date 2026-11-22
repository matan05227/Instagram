import { Link } from 'react-router-dom'

export function ToyPreview({ toy }) {
    return <article className="toy-preview">
        <header>
            <Link to={`/toy/${toy._id}`}>{toy.vendor}</Link>
        </header>

        <p>Speed: <span>{toy.speed.toLocaleString()} Km/h</span></p>
        {toy.owner && <p>Owner: <span>{toy.owner.fullname}</span></p>}

    </article>
}