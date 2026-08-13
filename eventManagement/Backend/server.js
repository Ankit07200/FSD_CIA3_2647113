const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Mongodb Connected"))
.catch(err => console.log(err));

const eventSchema = new mongoose.Schema({
    Eventname: {
        type: String,
        required: true
    },
    EventType: {
        type: String,
        required: true
    },
    ResourcePerson: {
        type: String,
        required: true
    },
    EventDate: {
        type: Date,
        required: true
    },
    Venue: {
        type: String,
        required: true
    },
    MaxParticipants: {
        type: Number,
        required: true,
        min: 1
    },
    RegStatus: {
        type: String,
        required: true
    }
});

const eventData = mongoose.model("eventData", eventSchema);

app.post("/api/events", async (req, res) => {
    const data = new eventData(req.body);
    await data.save();
    res.json(data);
});

app.get("/api/events", async (req, res) => {
    const data = await eventData.find();
    res.json(data);
});

app.get("/api/events/:id", async (req, res) => {
    const data = await eventData.findById(req.params.id);
    res.json(data);
});

app.put("/api/events/:id", async (req, res) => {
    const data = await eventData.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    res.json(data);
});

app.delete("/api/events/:id", async (req, res) => {
    await eventData.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});