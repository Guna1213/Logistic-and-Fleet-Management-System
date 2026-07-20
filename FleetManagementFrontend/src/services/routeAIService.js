import api from "../api/axios";

export const optimizePendingDeliveries = async () => {

    const response = await api.get(
        "/Route/optimize-pending"
    );

    return response.data;

};