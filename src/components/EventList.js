import { Fragment } from "react";
import styles from './EventList.module.css';

function EventList({ events, handleDelete }) {
    return (
        <Fragment>
            {events.length === 0 && <h3>No events yet</h3>}

            {events.map(event => (
                <div key={event.id} className={styles.card}>
                    <h2 className={styles.title}>{event.title}</h2>
                    <p>{event.location} - {event.date}</p>
                    <button onClick={() => handleDelete(event.id)}>Delete</button>
                </div>
            ))}
        </Fragment>
    );
}

export default EventList;