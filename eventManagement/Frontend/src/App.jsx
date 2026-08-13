import { useEffect, useState } from "react";
import axios from "axios";

import Header from "./components/Header";
import EventForm from "./components/EventForm";
import EventCard from "./components/EventCard";
import Footer from "./components/Footer";

function App() {
  <Header />

  const [events, setevents] = useState([]);

  const [eventData, seteventData] = useState({
    Eventname: "",
    EventType: "",
    ResourcePerson: "",
    EventDate: "",
    Venue: "",
    MaxParticipants: "",
    RegStatus: ""
  });

  const [editId, setEditId] = useState(null);

  const getEventData = async () => {

    try {

      const response = await axios.get("http://localhost:5000/api/events");

      setevents(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {
    getEventData();
  }, []);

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
        RegStatus: ""
      });

      getEventData();

    } catch (error) {

      console.log(error);

    }

  };

  const editEventData = (event) => {

    seteventData({
      Eventname: event.Eventname,
      EventType: event.EventType,
      ResourcePerson: event.ResourcePerson,
      EventDate: event.EventDate,
      Venue: event.Venue,
      MaxParticipants: event.MaxParticipants,
      RegStatus: event.RegStatus
    });

    setEditId(event._id);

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

      await axios.delete(`http://localhost:5000/api/events/${id}`);

      getEventData();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    

    <div className="min-h-screen bg-gray-100">

      <Header />

      <main className="max-w-7xl mx-auto p-6">

        <div className="mb-8">

          <h1 className="text-3xl font-bold">
            College Event Management System
          </h1>

          <p className="text-gray-500 mt-2">
            Add, View, Update and Delete records
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          <div>

            <EventForm
              formData={eventData}
              setFormData={seteventData}
              handleSubmit={handleSubmit}
              editId={editId}
            />

          </div>

          <div className="lg:col-span-2">

            {events.length === 0 ? (

              <div className="bg-white p-10 text-center rounded-lg shadow">

                <div className="text-4xl">
                  👨‍🎓
                </div>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 gap-5">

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
      <Footer />

    </div>

  );
}

export default App;