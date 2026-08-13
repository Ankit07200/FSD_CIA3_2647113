function EventCard({ event, editEvent, deleteEvent }) {

  return (
    <div className="bg-white p-5 rounded-lg shadow">

      <h3 className="text-xl font-bold mb-4">
        {event.Eventname}
      </h3>

      <p>Event Type: {event.EventType}</p>

      <p>Resource Person: {event.ResourcePerson}</p>

      <p>Event Date: {new Date(event.EventDate).toLocaleDateString()}</p>

      <p>Venue: {event.Venue}</p>

      <p>Maximum Participants: {event.MaxParticipants}</p>

      <p>Registration Status: {event.RegStatus}</p>

      <div className="flex gap-2 mt-4">

        <button
          onClick={() => editEvent(event)}
          className="bg-blue-600 text-white p-2 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => deleteEvent(event._id)}
          className="bg-red-500 text-white p-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default EventCard;