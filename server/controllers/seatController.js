const Seat = require("../models/Seat");
const Student = require("../models/Student");

// Add Seat
const addSeat = async (req, res) => {
  try {
    const seat = await Seat.create(req.body);

    res.status(201).json({
      success: true,
      message: "Seat added successfully",
      seat,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Seats
const getSeats = async (req, res) => {
  try {
    const seats = await Seat.find().populate("student");

    res.status(200).json({
      success: true,
      count: seats.length,
      seats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Assign Student to Seat
const assignSeat = async (req, res) => {
  try {
    const { studentId } = req.body;

    const seat = await Seat.findById(req.params.id);

    if (!seat) {
      return res.status(404).json({
        success: false,
        message: "Seat not found",
      });
    }

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }
    // check if the student already has a seat
    const existingSeat = await Seat.findOne({
      student: studentId,
    });

    if (existingSeat) {
      return res.status(400).json({
        success: false,
        message: "This student is already assigned to another seat.",
      });
    }

    seat.student = studentId;
    seat.status = "Occupied";

    student.seatNumber = seat.seatNumber;
    await student.save();

    await seat.save();

    res.status(200).json({
      success: true,
      message: "Seat assigned successfully",
      seat,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove Student from Seat
const removeSeat = async (req, res) => {
  try {
    const seat = await Seat.findById(req.params.id).populate("student");

    if (!seat) {
      return res.status(404).json({
        success: false,
        message: "Seat not found",
      });
    }

    if (seat.student) {
      seat.student.seatNumber = "";
      await seat.student.save();
    }

    seat.student = null;
    seat.status = "Available";

    await seat.save();

    res.status(200).json({
      success: true,
      message: "Seat is now available",
      seat,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addSeat,
  getSeats,
  assignSeat,
  removeSeat,
};
