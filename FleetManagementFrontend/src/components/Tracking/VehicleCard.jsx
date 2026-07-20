function VehicleCard({ vehicle }) {

    return (

        <div className="bg-white shadow rounded-xl p-4">

            <h2 className="text-xl font-bold">

                🚚 {vehicle.vehicleNo}

            </h2>

            <p>

                👤 {vehicle.driverName}

            </p>

            <p>

                🚀 {vehicle.speed} km/h

            </p>

            <p>

                📍 {vehicle.status}

            </p>

            <p>

                ➡ {vehicle.nextStop}

            </p>

        </div>

    );

}

export default VehicleCard;