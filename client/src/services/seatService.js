import api from "./api";

export const getSeats = async () => {
  const response = await api.get("/seats");
  return response.data.seats;
};

export const assignSeat = async (seatId, studentId) => {
  const response = await api.put(`/seats/${seatId}/assign`, {
    studentId,
  });

  return response.data;
};

export const removeSeat = async (seatId) => {
  const response = await api.put(`/seats/${seatId}/remove`);
  return response.data;
};

