import api from "./api";

export const createTimesheet = async (payload) => {
  const response = await api.post("/timesheets", payload);
  return response.data;
};

export const getTimesheets = async (employeeId) => {
  const response = await api.get(`/timesheets?employeeId=${employeeId}`);
  return response.data;
};

export const getTimesheetById = async (id) => {
  const response = await api.get(`/timesheets/${id}`);
  return response.data;
};

export const updateTimesheet = async (id, payload) => {
  const response = await api.patch(`/timesheets/${id}`, payload);
  return response.data;
};
