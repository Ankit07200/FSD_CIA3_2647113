function EventCard({
  events,
  editEventData,
  deleteEventData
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
        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-800">
            {events.EventName}
          </h3>



        </div>

      </div>


      <div className="mt-6 space-y-3">

        <div className="flex justify-between gap-4">

          <span className="text-sm text-slate-500">
            EventType
          </span>

          <span className="text-sm font-medium text-slate-700 text-right">
            {events.eventType}
          </span>

        </div>


        <div className="flex justify-between">

          <span className="text-sm text-slate-500">
            ResoursePerson
          </span>

          <span className="text-sm font-medium text-slate-700">
            {student.age}
          </span>

        </div>



      </div>

    </div>
  );
}

export default EventCard;