import api from "../api/axios";

// ===============================
// Get All Deliveries
// ===============================
export const getDeliveries = async () => {
    const response = await api.get("/Delivery");
    return response.data;
};

// ===============================
// Get Delivery By Id
// ===============================
export const getDeliveryById = async (id) => {
    const response = await api.get(`/Delivery/${id}`);
    return response.data;
};

// ===============================
// Add Delivery
// ===============================
export const addDelivery = async (delivery) => {
    const response = await api.post("/Delivery", delivery);
    return response.data;
};

// ===============================
// Update Delivery
// ===============================
export const updateDelivery = async (id, delivery) => {
    const response = await api.put(`/Delivery/${id}`, delivery);
    return response.data;
};

// ===============================
// Delete Delivery
// ===============================
export const deleteDelivery = async (id) => {
    const response = await api.delete(`/Delivery/${id}`);
    return response.data;
};