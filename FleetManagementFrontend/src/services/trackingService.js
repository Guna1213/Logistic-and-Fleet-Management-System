import api from "../api/axios";

export const getLiveTracking = async () => {

    const response = await api.get(
        "/Route/optimize-pending"
    );

    return response.data;

};