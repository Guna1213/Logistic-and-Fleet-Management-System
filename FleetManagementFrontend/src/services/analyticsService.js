import api from "../api/axios";

// ===========================
// Dashboard Summary
// ===========================
export const getDashboardSummary = async () => {
    const response = await api.get("/Analytics/dashboard");
    return response.data;
};

// ===========================
// Vehicle Status
// ===========================
export const getVehicleStatus = async () => {
    const response = await api.get("/Analytics/vehicle-status");
    return response.data;
};

// ===========================
// Delivery Status
// ===========================
export const getDeliveryStatus = async () => {
    const response = await api.get("/Analytics/delivery-status");
    return response.data;
};

// ===========================
// Monthly Maintenance Cost
// ===========================
export const getMaintenanceCost = async () => {
    const response = await api.get("/Analytics/maintenance-cost");
    return response.data;
};

// ===========================
// Monthly Deliveries
// ===========================
export const getMonthlyDeliveries = async () => {
    const response = await api.get("/Analytics/monthly-deliveries");
    return response.data;
};