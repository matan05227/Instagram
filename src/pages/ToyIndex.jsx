import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

import { loadToies, addToy, updateToy, removeToy, addToyMsg } from '../store/actions/toy.actions'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'
import { toieservice } from '../services/toy/'
import { userService } from '../services/user'

import { ToyList } from '../cmps/ToyList'
import { ToyFilter } from '../cmps/ToyFilter'

export function ToyIndex() {

    const [filterBy, setFilterBy] = useState(toieservice.getDefaultFilter())
    const toies = useSelector(storeState => storeState.toyModule.toies)

    useEffect(() => {
        loadToies(filterBy)
    }, [filterBy])

    async function onRemoveToy(toyId) {
        try {
            await removeToy(toyId)
            showSuccessMsg('Toy removed')
        } catch (err) {
            showErrorMsg('Cannot remove toy')
        }
    }

    async function onAddToy() {
        const toy = toieservice.getEmptyToy()
        toy.vendor = prompt('Vendor?', 'Some Vendor')
        try {
            const savedToy = await addToy(toy)
            showSuccessMsg(`Toy added (id: ${savedToy._id})`)
        } catch (err) {
            showErrorMsg('Cannot add toy')
        }
    }

    async function onUpdateToy(toy) {
        const speed = +prompt('New speed?', toy.speed) || 0
        if (speed === 0 || speed === toy.speed) return

        const toyToSave = { ...toy, speed }
        try {
            const savedToy = await updateToy(toyToSave)
            showSuccessMsg(`Toy updated, new speed: ${savedToy.speed}`)
        } catch (err) {
            showErrorMsg('Cannot update toy')
        }
    }

    return (
        <section className="toy-index">
            <header>
                <h2>Toies</h2>
                {userService.getLoggedinUser() && <button onClick={onAddToy}>Add a Toy</button>}
            </header>
            <ToyFilter filterBy={filterBy} setFilterBy={setFilterBy} />
            <ToyList
                toies={toies}
                onRemoveToy={onRemoveToy}
                onUpdateToy={onUpdateToy} />
        </section>
    )
}