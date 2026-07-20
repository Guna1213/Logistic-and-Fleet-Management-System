import { Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";

const truckIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
    iconSize: [40, 40],
    iconAnchor: [20, 20]
});

function VehicleMarker({ vehicle }) {

    const [index, setIndex] = useState(0);

    useEffect(() => {

        if (
    !vehicle.route ||
    !vehicle.route.roadCoordinates ||
    vehicle.route.roadCoordinates.length === 0
)
            return;

        setIndex(0);

        const timer = setInterval(() => {

            setIndex(prev => {

                if (prev >= vehicle.route.roadCoordinates.length - 1)
                    return prev;

                return prev + 1;

            });

        }, 300);

        return () => clearInterval(timer);

    }, [vehicle]);

    const position =
        vehicle.route.roadCoordinates &&
        vehicle.route.roadCoordinates.length > 0
            ? vehicle.route.roadCoordinates[index]
            : [
                vehicle.latitude,
                vehicle.longitude
            ];

    return (

        <Marker
            position={position}
            icon={truckIcon}
        >

            <Popup>

                <b>{vehicle.vehicleNo}</b>

                <br />

                Driver : {vehicle.driverName}

                <br />

                Speed : {vehicle.speed} km/h

                <br />

                Status : {vehicle.status}

                <br />

                Next Stop : {vehicle.nextStop}

            </Popup>

        </Marker>

    );

}

export default VehicleMarker;