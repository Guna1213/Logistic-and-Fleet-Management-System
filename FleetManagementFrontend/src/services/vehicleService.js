import api from "../api/axios";

// Get All Vehicles
export const getVehicles = async () => {
    const response = await api.get("/Vehicle");
    return response.data.data;
};

// Get Vehicle By Id
export const getVehicleById = async (id) => {
    const response = await api.get(`/Vehicle/${id}`);
    return response.data.data;
};

// Add Vehicle
export const addVehicle = async (vehicle) => {
    const response = await api.post("/Vehicle", vehicle);
    return response.data;
};

// Update Vehicle
export const updateVehicle = async (id, vehicle) => {
    const response = await api.put(`/Vehicle/${id}`, vehicle);
    return response.data;
};

// Delete Vehicle
export const deleteVehicle = async (id) => {
    const response = await api.delete(`/Vehicle/${id}`);
    return response.data;
};

export const getVehicleDropdown = async () => {
    const response = await api.get("/Vehicle");
    return response.data.data;
};