import api from "../api/axios";

export const askChatbot = async (message) => {

    const response = await api.post("/Chat", {
        message
    });

    return response.data;
};