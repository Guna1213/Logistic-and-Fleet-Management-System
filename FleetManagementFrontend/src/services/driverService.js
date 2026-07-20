import api from "../api/axios";

// ===============================
// Get All Drivers
// ===============================
export const getDrivers = async () => {
    const response = await api.get("/Driver");
    return response.data.data;
};

// ===============================
// Get Driver By Id
// ===============================
export const getDriverById = async (id) => {
    const response = await api.get(`/Driver/${id}`);
    return response.data.data;
};

// ===============================
// Add Driver
// ===============================
export const addDriver = async (driver) => {
    const response = await api.post("/Driver", driver);
    return response.data;
};

// ===============================
// Update Driver
// ===============================
export const updateDriver = async (id, driver) => {
    const response = await api.put(`/Driver/${id}`, driver);
    return response.data;
};

// ===============================
// Delete Driver
// ===============================
export const deleteDriver = async (id) => {
    const response = await api.delete(`/Driver/${id}`);
    return response.data;
};

export const getDriverDropdown = async () => {
    const response = await api.get("/Driver");
    return response.data.data;
};