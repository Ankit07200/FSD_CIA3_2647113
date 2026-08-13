function EventForm({
  formData,
  setFormData,
  handleSubmit,
  editId
}) {

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      {/* Heading */}
      <div className="mb-6">

        <h2 className="text-xl font-bold text-slate-800">
          {editId ? "Edit Event" : "Add New Event"}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          {editId
            ? "Update event information"
            : "Enter event details below"}
        </p>

      </div>


      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            EventName
          </label>

          <input
            type="text"
            placeholder="Enter Event Name"
            value={formData.Eventname}
            onChange={(e) => setFormData({
              ...formData,
              Eventname: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>

        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            EventType
          </label>

          <select
            value={formData.EventType}
            onChange={(e) => setFormData({
              ...formData,
              EventType: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            bg-white outline-none focus:ring-2 focus:ring-blue-500"
            required>

            <option value="">
              Select Event Type
            </option>

            <option value="Workshop">
              Workshop
            </option>

            <option value="Hackathon">
              Hackathon
            </option>

            <option value="Seminar">
              Seminar
            </option>

            <option value="Masterclass">
              Masterclass
            </option>

            <option value="Competition">
              Competition
            </option>

          </select>

        </div>

        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Resource Person
          </label>

          <input
            type="text"
            placeholder="Enter Resource Person"
            value={formData.ResourcePerson}
            onChange={(e) => setFormData({
              ...formData,
              ResourcePerson: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            EventDate
          </label>

          <input
            type="date"
            value={formData.EventDate}
            onChange={(e) => setFormData({
              ...formData,
              EventDate: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Venue
          </label>

          <input
            type="text"
            placeholder="Enter Venue"
            value={formData.Venue}
            onChange={(e) => setFormData({
              ...formData,
              Venue: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Maximum Participants
          </label>

          <input
            type="number"
            min="1"
            placeholder="Enter Maximum Participants"
            value={formData.MaxParticipants}
            onChange={(e) => setFormData({
              ...formData,
              MaxParticipants: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Registration Status
          </label>

          <select
            value={formData.RegStatus}
            onChange={(e) => setFormData({
              ...formData,
              RegStatus: e.target.value
            })}
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            bg-white outline-none focus:ring-2 focus:ring-blue-500"
            required>

            <option value="">
              Select Registration Status
            </option>

            <option value="Open">
              Open
            </option>

            <option value="Closed">
              Closed
            </option>

          </select>

        </div>


        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700
          text-white font-semibold py-3 rounded-lg
          transition duration-200"
        >

          {editId
            ? "Update Event"
            : "Add Event"}

        </button>


        {/* CANCEL */}
        {editId && (

          <button
            type="button"
            onClick={() => {

              setFormData({
                Eventname: "",
                EventType: "",
                ResourcePerson: "",
                EventDate: "",
                Venue: "",
                MaxParticipants: "",
                RegStatus: ""
              });

            }}
            className="w-full bg-slate-200 hover:bg-slate-300
            text-slate-700 font-semibold py-3 rounded-lg"
          >
            Cancel
          </button>

        )}

      </form>

    </div>
  );
}

export default EventForm;