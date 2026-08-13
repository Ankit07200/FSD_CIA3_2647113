function EventForm({ formData, setFormData, handleSubmit, editId }) {

  return (
    <div className="bg-white p-5 rounded-lg shadow">

      <h2 className="text-xl font-bold mb-2">
        {editId ? "Edit Event" : "Add New Event"}
      </h2>

      <p className="text-gray-500 mb-5">
        {editId ? "Update event details" : "Enter event details"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label>Event Name</label>
          <input
            type="text"
            placeholder="Enter Event Name"
            value={formData.Eventname}
            onChange={(e) =>
              setFormData({ ...formData, Eventname: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Event Type</label>
          <select
            value={formData.EventType}
            onChange={(e) =>
              setFormData({ ...formData, EventType: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Event Type</option>
            <option value="Workshop">Workshop</option>
            <option value="Hackathon">Hackathon</option>
            <option value="Seminar">Seminar</option>
            <option value="Masterclass">Masterclass</option>
            <option value="Competition">Competition</option>
          </select>
        </div>

        <div>
          <label>Resource Person</label>
          <input
            type="text"
            placeholder="Enter Resource Person"
            value={formData.ResourcePerson}
            onChange={(e) =>
              setFormData({ ...formData, ResourcePerson: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Event Date</label>
          <input
            type="date"
            value={formData.EventDate}
            onChange={(e) =>
              setFormData({ ...formData, EventDate: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Venue</label>
          <input
            type="text"
            placeholder="Enter Venue"
            value={formData.Venue}
            onChange={(e) =>
              setFormData({ ...formData, Venue: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Maximum Participants</label>
          <input
            type="number"
            min="1"
            placeholder="Enter Maximum Participants"
            value={formData.MaxParticipants}
            onChange={(e) =>
              setFormData({ ...formData, MaxParticipants: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label>Registration Status</label>
          <select
            value={formData.RegStatus}
            onChange={(e) =>
              setFormData({ ...formData, RegStatus: e.target.value })
            }
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Status</option>
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          {editId ? "Update Event" : "Add Event"}
        </button>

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
            className="w-full bg-gray-200 p-2 rounded"
          >
            Cancel
          </button>
        )}

      </form>

    </div>
  );
}

export default EventForm;