import api from "../api/axios";

export const getMaintenanceLogs = async () => {
    const response = await api.get("/Maintenance");
    return response.data;
};

export const getMaintenanceById = async (id) => {
    const response = await api.get(`/Maintenance/${id}`);
    return response.data;
};

export const addMaintenance = async (data) => {
    const response = await api.post("/Maintenance", data);
    return response.data;
};

export const updateMaintenance = async (id, data) => {
    const response = await api.put(`/Maintenance/${id}`, data);
    return response.data;
};

export const deleteMaintenance = async (id) => {
    const response = await api.delete(`/Maintenance/${id}`);
    return response.data;
};