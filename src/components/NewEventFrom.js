// useRef() Hook

import './NewEventFrom.css'
import { useRef } from 'react'
import { v4 as uuidv4 } from 'uuid'

function NewEventFrom({ newEvent, closeModal }) {
    const title = useRef()
    const date = useRef()
    const location = useRef('Fergana')

    const resetInput = () => {
        title.current.value = ''
        date.current.value = ''
        location.current.value = ''
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const event = {
            title: title.current.value,
            date: date.current.value,
            location: location.current.value,
            id: uuidv4()
        }

        newEvent(event)
        resetInput()
    }

    return (
        <form className='new-event-form' onSubmit={handleSubmit}>
            <label>
                <span>Event Title:</span>
                <input type="text" ref={title} required />
            </label>
            <label>
                <span>Event Date:</span>
                <input type="date" ref={date} required/>
            </label>
            <label>
                <span>Event Location:</span>
                <br />
                <select ref={location}>
                    <option value="Fergana">Fergana</option>
                    <option value="Andijan">Andijan</option>
                    <option value="Namangan">Namangan</option>
                    <option value="Tashkent">Tashkent</option>
                    <option value="Syrdarya">Syrdarya</option>
                    <option value="Jizzakh">Jizzakh</option>
                    <option value="Samarkand">Samarkand</option>
                    <option value="Kashkadarya">Kashkadarya</option>
                    <option value="Surkhandarya">Surkhandarya</option>
                    <option value="Bukhara">Bukhara</option>
                    <option value="Navoiy">Navoiy</option>
                    <option value="Khorezm">Khorezm</option>
                    <option value="Karakalpakstan">Karakalpakstan</option>
                </select>

            </label>
            <button>Submit</button>
            <button className="close-btn" onClick={closeModal}>Close</button>
        </form>
    )
}

export default NewEventFrom


// useSate() Hook

// import './NewEventFrom.css'
// import { useState } from 'react'
// import { v4 as uuidv4 } from 'uuid'

// function NewEventFrom({ newEvent , closeModal}) {
//     const [title, setTitle] = useState('')
//     const [date, setDate] = useState(`${new Date().getFullYear()}-${new Date().getMonth() + 1}-${new Date().getDate()}`)
//     const [location, setLocation] = useState('Fergana')

//     const resetInput = () => {
//         setTitle('')
//         setDate('')
//     }

//     const handleSubmit = (e) => {
//         e.preventDefault()

//         const event = {
//             title: title,
//             date: date,
//             location: location,
//             id: uuidv4()
//         }

//         newEvent(event)
//         resetInput()
//     }

//     return (
//         <form className='new-event-form' onSubmit={handleSubmit}>
//             <label>
//                 <span>Event Title:</span>
//                 <input type="text" onChange={(e) => setTitle(e.target.value)} value={title} />
//             </label>
//             <label>
//                 <span>Event Date:</span>
//                 <input type="date" onChange={(e) => setDate(e.target.value)} value={date} />
//             </label>
//             <label>
//                 <span>Event Location:</span>
//                 <br />
//                 <select onChange={(e) => setLocation(e.target.value)}>
//                     <option value="Fergana">Fergana</option>
//                     <option value="Andijan">Andijan</option>
//                     <option value="Namangan">Namangan</option>
//                     <option value="Tashkent">Tashkent</option>
//                     <option value="Syrdarya">Syrdarya</option>
//                     <option value="Jizzakh">Jizzakh</option>
//                     <option value="Samarkand">Samarkand</option>
//                     <option value="Kashkadarya">Kashkadarya</option>
//                     <option value="Surkhandarya">Surkhandarya</option>
//                     <option value="Bukhara">Bukhara</option>
//                     <option value="Navoiy">Navoiy</option>
//                     <option value="Khorezm">Khorezm</option>
//                     <option value="Karakalpakstan">Karakalpakstan</option>
//                 </select>

//             </label>
//             <button>Submit</button>
//             <button className="close-btn" onClick={closeModal}>Close</button>
//         </form>
//     )
// }

// export default NewEventFrom