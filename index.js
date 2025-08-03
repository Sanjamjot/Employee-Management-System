// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/studentdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  dob: String,
  department: String,
  healthStatus: String,
  emergencyContact: String,
  active: { type: Boolean, default: true }
});

const Student = mongoose.model('Student', studentSchema);

// Routes

// Get all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create student
app.post('/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json({ message: "Student saved" });
  } catch (err) {
    res.status(400).json({ error: 'Failed to save student' });
  }
});

// Delete student
app.delete('/students/:id', async (req, res) => {
  try {
    const result = await Student.deleteOne({ _id: req.params.id });
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: 'Delete failed' });
  }
});

// Update status
app.patch('/students/status/:id', async (req, res) => {
  try {
    const result = await Student.updateOne(
      { _id: req.params.id },
      { $set: { active: req.body.active } }
    );
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: 'Status update failed' });
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
