import { userService } from '../services/user'
import { ToyPreview } from './ToyPreview'

export function ToyList({ toys, onRemoveToy, onUpdateToy }) {

    function shouldShowActionBtns(toy) {
        const user = userService.getLoggedinUser()

        if (!user) return false
        if (user.isAdmin) return true
        return toy.owner?._id === user._id
    }

    return <section>
        <ul className="toy-list">
            {toys.map(toy =>
                <li key={toy._id}>
                    <ToyPreview toy={toy} />
                    {shouldShowActionBtns(toy) && <div className="actions">
                        <button onClick={() => onUpdateToy(toy)}>Edit</button>
                        <button onClick={() => onRemoveToy(toy._id)}>x</button>
                    </div>}
                </li>)
            }
        </ul>
    </section>
}