const express = require("express");

const {
  addSeat,
  getSeats,
  assignSeat,
  removeSeat,
} = require("../controllers/seatController");

const router = express.Router();

router.post("/", addSeat);

router.get("/", getSeats);

router.put("/:id/assign", assignSeat);

router.put("/:id/remove", removeSeat);

module.exports = router;