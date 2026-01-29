import './App.css';
import { useState } from 'react';
import Title from './components/Title';
import Modal from './components/Modal.js';
import EventList from './components/EventList.js';
import NewEventFrom from './components/NewEventFrom.js';

function App() {
  const [name, setName] = useState('Lazizbek');
  const [showModal, setShowModal] = useState(false);
  const [showContent, setShowContent] = useState(true);
  const [events, setEvents] = useState([]);

  const newEvent = (event) => {
    setEvents((prev) => {
      return [...prev, event]
    })
    setShowModal(false)
  }

  const changeName = () => {
    if (name === 'Lazizbek') {
      setName('Jalaliddin')
    } else if (name === 'Jalaliddin') {
      setName('Abdulhamid')
    } else {
      setName('Lazizbek')
    }
  }

  const handleDelete = (id) => {
    const filteredEvents = events.filter((event) => {
      return event.id !== id
    })
    setEvents(filteredEvents)
  }

  const closeModal = () => {
    setShowModal(false)
  }

  let subtitle = 'Something about React...';
  return (
    <div className='App'>
      <h2>
        Hello, My name is {name} and</h2>
      <h1>
        Welcome to my first React website!
      </h1>
      <button onClick={changeName}>Change Name</button>
      <br />
      <hr />
      <Title title="Events List" subtitle={subtitle} />
      {showContent && <button onClick={() => setShowContent(false)}>Show Events</button>}
      {!showContent && <button onClick={() => setShowContent(true)}>Hide Events</button>}
      <button className='show-btn' onClick={() => setShowModal(true)}>Add Event</button>
      <br /><br />
      {showContent && <EventList events={events} handleDelete={handleDelete} />}
      {showModal && <Modal closeModal={closeModal}>
        <NewEventFrom newEvent={newEvent} closeModal={closeModal}/>
      </Modal>}
    </div>
  );
}

export default App;