import axios from "axios";

const API_KEY = import.meta.env.VITE_ORS_API_KEY;

export async function getRoadRoute(stops) {

    const coordinates = stops.map(stop => [
        stop.y,
        stop.x
    ]);

    const response = await axios.post(
        "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
        {
            coordinates
        },
        {
            headers: {
                Authorization: API_KEY,
                "Content-Type": "application/json"
            }
        }
    );

    return response.data.features[0].geometry.coordinates.map(point => [
        point[1],
        point[0]
    ]);
}