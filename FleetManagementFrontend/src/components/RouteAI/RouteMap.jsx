import { useEffect, useState } from "react";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline
} from "react-leaflet";
import axios from "axios";

function RouteMap({ result }) {

    const [roadRoute, setRoadRoute] = useState([]);

     useEffect(() => {

    if (
        !result ||
        !result.optimizedRoute ||
        result.optimizedRoute.length === 0
    ) {
        return;
    }

    const loadRoadRoute = async () => {

        try {

            const coordinates = result.optimizedRoute.map(stop => [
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
                        Authorization: import.meta.env.VITE_ORS_API_KEY,
                        "Content-Type": "application/json"
                    }
                }
            );

            const geometry =
                response.data.features[0].geometry.coordinates;

            const route = geometry.map(point => [
                point[1],
                point[0]
            ]);

            setRoadRoute(route);

        }
        catch (error) {
            console.error(error);
        }
    };

    loadRoadRoute();

}, [result]);

    if (
    !result ||
    !result.optimizedRoute ||
    result.optimizedRoute.length === 0
)
    return null;

const center = [
    result.optimizedRoute[0].x,
    result.optimizedRoute[0].y
];

    return (

        <div
            className="rounded-xl overflow-hidden shadow-lg"
            style={{ height: "500px" }}
        >

            <MapContainer
                center={center}
                zoom={8}
                style={{
                    height: "100%",
                    width: "100%"
                }}
            >

                <TileLayer
                    attribution="© OpenStreetMap"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {
                    result.optimizedRoute.map((stop, index) => (

                        <Marker
                            key={index}
                            position={[
                                stop.x,
                                stop.y
                            ]}
                        >

                            <Popup>

                                <b>{stop.name}</b>

                                <br />

                                Stop {index + 1}

                            </Popup>

                        </Marker>

                    ))
                }

                {
                    roadRoute.length > 0 && (

                        <Polyline
                            positions={roadRoute}
                            pathOptions={{
                                color: "blue",
                                weight: 5
                            }}
                        />

                    )
                }

            </MapContainer>

        </div>

    );

}

export default RouteMap;