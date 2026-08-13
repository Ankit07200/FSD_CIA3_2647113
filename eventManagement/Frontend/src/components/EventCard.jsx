function EventCard({
  event,
  editEvent,
  deleteEvent
}) {

  return (
    <div
      className="bg-white rounded-2xl shadow-md
      hover:shadow-xl transition duration-300 p-6"
    >

      <div className="flex items-center gap-4">

        <div
          className="w-14 h-14 bg-blue-100 text-blue-600
          rounded-full flex items-center justify-center
          text-xl font-bold"
        >
          E
        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-800">
            {event.Eventname}
          </h3>

        </div>

      </div>


      <div className="mt-6 space-y-3">

        <div className="flex justify-between gap-4">

          <span className="text-sm text-slate-500">
            EventType
          </span>

          <span className="text-sm font-medium text-slate-700 text-right">
            {event.EventType}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            Resource Person
          </span>

          <span className="text-sm font-medium text-slate-700">
            {event.ResourcePerson}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            Event Date
          </span>

          <span className="text-sm font-medium text-slate-700">
            {new Date(event.EventDate).toLocaleDateString()}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            Venue
          </span>

          <span className="text-sm font-medium text-slate-700">
            {event.Venue}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            Max Participants
          </span>

          <span className="text-sm font-medium text-slate-700">
            {event.MaxParticipants}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            Registration Status
          </span>

          <span className="text-sm font-medium text-slate-700">
            {event.RegStatus}
          </span>

        </div>


        <div className="flex gap-3 pt-4">

          <button
            onClick={() => editEvent(event)}
            className="flex-1 bg-blue-600 hover:bg-blue-700
            text-white font-semibold py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => deleteEvent(event._id)}
            className="flex-1 bg-red-500 hover:bg-red-600
            text-white font-semibold py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default EventCard;