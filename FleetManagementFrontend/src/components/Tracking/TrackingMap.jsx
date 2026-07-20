import {
    MapContainer,
    TileLayer,
    Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { Fragment } from "react";
import VehicleMarker from "./VehicleMarker";

function TrackingMap({ vehicles }) {

    if (!vehicles || vehicles.length === 0)
        return null;
console.log("Vehicles:", vehicles);
console.log("First vehicle:", vehicles[0]);
console.log("Road:", vehicles[0]?.route?.roadCoordinates);
    return (

        <MapContainer
            center={[
                vehicles[0].route.roadCoordinates[0][0],
                vehicles[0].route.roadCoordinates[0][1]
            ]}
            zoom={7}
            style={{
                height: "600px",
                width: "100%"
            }}
        >
<Fragment key={vehicle.vehicleId}>
    ...
</Fragment>
            <TileLayer
                attribution="© OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {

                vehicles.map(vehicle => (

                    <div key={vehicle.vehicleId}>

                        {

                            vehicle.route?.roadCoordinates &&
                            vehicle.route.roadCoordinates.length > 1 && (

                                <Polyline
                                    positions={vehicle.route.roadCoordinates}
                                    pathOptions={{
                                        color: "blue",
                                        weight: 5
                                    }}
                                />

                            )

                        }

                        <VehicleMarker
                            key={vehicle.vehicleId}
                            vehicle={vehicle}
                        />

                    </div>

                ))

            }

        </MapContainer>

    );

}
export default TrackingMap;