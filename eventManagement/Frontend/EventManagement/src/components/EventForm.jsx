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
          {editId ? "Edit Student" : "Add new item"}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          {editId
            ? "Update student information"
            : "Enter student details below"}
        </p>

      </div>


      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
           EventName
           </label>

          <input
            type="text" placeholder="Enter Event Name " value={formData.name} onChange={(e) =>setFormData({...formData,name: e.target.value
              })
            }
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
            value={formData.department}
            onChange={(e) =>setFormData({...formData,department: e.target.value
              })
            }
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
           Resourse Person
          </label>

          <input
            type="text" placeholder="Enter Resourse Person" value={formData.name} onChange={(e) =>
              setFormData({...formData,name: e.target.value
              })
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            EventDate
          </label>

          <input type="date" value={formData.email} onChange={(e) =>
              setFormData({...formData,email: e.target.value
              })
            }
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
            type="String"
            placeholder="Enter Venue"
            value={formData.age}
            onChange={(e) =>
              setFormData({...formData,age: e.target.value
              })
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>



        {/* DATE */}
        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Date of Birth
          </label>

          <input
            type="date"
            value={formData.dob}
            onChange={(e) =>
              setFormData({
                ...formData,
                dob: e.target.value
              })
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3
            outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

        </div>


        {/* RADIO BUTTON */}
        <div>

          <label className="block text-sm font-medium text-slate-700 mb-3">
            Gender
          </label>

          <div className="flex gap-6">

            {/* Male */}
            <label className="flex items-center gap-2 cursor-pointer">

              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gender: e.target.value
                  })
                }
                className="w-4 h-4 accent-blue-600"
              />

              <span className="text-sm text-slate-700">
                Male
              </span>

            </label>


            {/* Female */}
            <label className="flex items-center gap-2 cursor-pointer">

              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gender: e.target.value
                  })
                }
                className="w-4 h-4 accent-blue-600"
              />

              <span className="text-sm text-slate-700">
                Female
              </span>

            </label>


            {/* Other */}
            <label className="flex items-center gap-2 cursor-pointer">

              <input
                type="radio"
                name="gender"
                value="Other"
                checked={formData.gender === "Other"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gender: e.target.value
                  })
                }
                className="w-4 h-4 accent-blue-600"
              />

              <span className="text-sm text-slate-700">
                Other
              </span>

            </label>

          </div>

        </div>


        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700
          text-white font-semibold py-3 rounded-lg
          transition duration-200"
        >

          {editId
            ? "Update Student"
            : "Add Student"}

        </button>


        {/* CANCEL */}
        {editId && (

          <button
            type="button"
            onClick={() => {

              setFormData({
                name: "",
                email: "",
                age: "",
                department: "",
                dob: "",
                gender: ""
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