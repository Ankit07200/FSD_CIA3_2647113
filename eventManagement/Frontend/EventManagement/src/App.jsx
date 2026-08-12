import { useEffect, useState } from "react";
import axios from "axios";

import Header from "./components/Header";
import StudentForm from "./components/EventForm";
import StudentCard from "./components/EventCard";

function App() {

  const [events, setevents] = useState([]);
  //students,setstudents

  const [eventData, seteventData] = useState({   //formData, setFormData
  Eventname: "",
  EventType: "",
  ResousePerson: "",
  EventDate: "",
  Venue: "",
  MaxParticipants: "",
  RegStatus:""
});

  const [editId, setEditId] = useState(null);

  // READ
  const getEventData = async () => {  //getStudents

    try {

      const response = await axios.get(
        "http://localhost:5000/evetns"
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
          `http://localhost:5000/events/${editId}`,
          eventData
        );

        setEditId(null);

      } else {

        await axios.post(
          "http://localhost:5000/events",
          eventData
        );

      }

seteventData({
  Eventname: "",
  EventType: "",
  ResousePerson: "",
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

  setFormData({
  Eventname: events.Eventname,
  EventType: events.EventType,
  ResousePerson: events.ResousePerson,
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

    try {

      await axios.delete(
        `http://localhost:5000/events/${id}`
      );

      getEventData();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-slate-100 flex flex-col">

      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">

        {/* Page Heading */}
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
              formData={formData}
              setFormData={setFormData}
              handleSubmit={handleSubmit}
              editId={editId}
            />

          </div>

          <div className="lg:col-span-2">

            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-xl font-bold text-slate-800">
                  Registrations
                </h2>

                <p className="text-sm text-slate-500">
                  {events.length} Events
                  {events.length !== 1 ? "e" : ""} registered
                </p>

              </div>

              <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                {events.length}
              </div>

            </div>

            {events.length === 0 ? (

              <div className="bg-white rounded-2xl shadow-md p-12 text-center">

                <div className="text-5xl mb-4">
                  👨‍🎓
                </div>


              </div>

            ) : (

              <div className="grid md:grid-cols-2 gap-6">

                {events.map((events) => (

                  <StudentCard
                    key={student._id}
                    student={student}
                    editStudent={editStudent}
                    deleteStudent={deleteStudent}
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