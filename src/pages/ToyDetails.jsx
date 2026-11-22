import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'
import { loadToy, addToyMsg } from '../store/actions/toy.actions'


export function ToyDetails() {

  const { toyId } = useParams()
  const toy = useSelector(storeState => storeState.toyModule.toy)

  useEffect(() => {
    loadToy(toyId)
  }, [toyId])

  async function onAddToyMsg(toyId) {
    try {
      await addToyMsg(toyId, 'bla bla ' + parseInt(Math.random() * 10))
      showSuccessMsg(`Toy msg added`)
    } catch (err) {
      showErrorMsg('Cannot add toy msg')
    }

  }

  return (
    <section className="toy-details">
      <Link to="/toy">Back to list</Link>
      <h1>Toy Details</h1>
      {toy && <div>
        <h3>{toy.vendor}</h3>
        <h4>{toy.speed} KMH</h4>
        <pre> {JSON.stringify(toy, null, 2)} </pre>
      </div>
      }
      <button onClick={() => { onAddToyMsg(toy._id) }}>Add toy msg</button>

    </section>
  )
}