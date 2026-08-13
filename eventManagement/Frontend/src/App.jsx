import { useEffect, useState } from "react";
import axios from "axios";

// import Header from "./components/Header";
import EventForm from "./components/EventForm";
import EventCard from "./components/EventCard";

function App() {

  const [events, setevents] = useState([]);

  const [eventData, seteventData] = useState({
  Eventname: "",
  EventType: "",
  ResourcePerson: "",
  EventDate: "",
  Venue: "",
  MaxParticipants: "",
  RegStatus:""
});

  const [editId, setEditId] = useState(null);

  // READ
  const getEventData = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/events"
      );

      setevents(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {
    getEventData();
  }, []);

  // CREATE / UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editId) {

        await axios.put(
          `http://localhost:5000/api/events/${editId}`,
          eventData
        );

        setEditId(null);

      } else {

        await axios.post(
          "http://localhost:5000/api/events",
          eventData
        );

      }

seteventData({
  Eventname: "",
  EventType: "",
  ResourcePerson: "",
  EventDate: "",
  Venue: "",
  MaxParticipants: "",
  RegStatus:""
});

      getEventData();

    } catch (error) {

      console.log(error);

    }

  };

  // EDIT
const editEventData = (events) => {

  seteventData({
  Eventname: events.Eventname,
  EventType: events.EventType,
  ResourcePerson: events.ResourcePerson,
  EventDate: events.EventDate,
  Venue: events.Venue,
  MaxParticipants: events.MaxParticipants,
  RegStatus:events.RegStatus
  });

  setEditId(events._id);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

  const deleteEventData = async (id) => {

    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:5000/api/events/${id}`
      );

      getEventData();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* <Header /> */}

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">

        <div className="mb-10">

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            College Event Management System
          </h1>

          <p className="text-slate-500 mt-2">
            Add, View, Update and Delete records
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Form */}
          <div className="lg:col-span-1">

            <EventForm
              formData={eventData}
              setFormData={seteventData}
              handleSubmit={handleSubmit}
              editId={editId}
            />

          </div>

          <div className="lg:col-span-2">


            {events.length === 0 ? (

              <div className="bg-white rounded-2xl shadow-md p-12 text-center">

                <div className="text-5xl mb-4">
                  👨‍🎓
                </div>


              </div>

            ) : (

              <div className="grid md:grid-cols-2 gap-6">

                {events.map((event) => (

                  <EventCard
                    key={event._id}
                    event={event}
                    editEvent={editEventData}
                    deleteEvent={deleteEventData}
                  />

                ))}

              </div>

            )}

          </div>

        </div>

      </main>


    </div>

  );
}

export default App;