import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getVehicles,
    deleteVehicle
} from "../../services/vehicleService";

function VehicleList() {
    const navigate = useNavigate();

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadVehicles();
    }, []);

    // Load Vehicles
    const loadVehicles = async () => {
        try {
            const data = await getVehicles();
            setVehicles(data);
        } catch (error) {
            console.error(error);
            alert("Failed to load vehicles.");
        } finally {
            setLoading(false);
        }
    };

    // Delete Vehicle
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this vehicle?"
        );

        if (!confirmDelete) return;

        try {
            await deleteVehicle(id);

            alert("Vehicle deleted successfully.");

            loadVehicles();
        } catch (error) {
            console.error(error);
            alert("Failed to delete vehicle.");
        }
    };

    // Search Vehicles
    const filteredVehicles = vehicles.filter((vehicle) =>
        vehicle.registrationNo
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        vehicle.vehicleType
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>

            {/* Header */}
            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Vehicle Management
                </h1>

                <button
                    onClick={() => navigate("/vehicles/add")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    Add Vehicle
                </button>

            </div>

            {/* Search Box */}
            <div className="mb-5">

                <input
                    type="text"
                    placeholder="Search by Registration No or Vehicle Type..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-lg px-4 py-2 w-full md:w-96"
                />

            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-lg p-5 overflow-x-auto">

                {loading ? (

                    <div className="text-center py-10 text-lg">
                        Loading Vehicles...
                    </div>

                ) : (

                    <table className="w-full border-collapse">

                        <thead>

                            <tr className="bg-gray-100">

                                <th className="border p-3">Registration No</th>
                                <th className="border p-3">Type</th>
                                <th className="border p-3">Fuel</th>
                                <th className="border p-3">Mileage</th>
                                <th className="border p-3">Status</th>
                                <th className="border p-3">Last Service</th>
                                <th className="border p-3">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredVehicles.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center p-6 text-gray-500"
                                    >
                                        No vehicles found.
                                    </td>

                                </tr>

                            ) : (

                                filteredVehicles.map((vehicle) => (

                                    <tr key={vehicle.id}>

                                        <td className="border p-3">
                                            {vehicle.registrationNo}
                                        </td>

                                        <td className="border p-3">
                                            {vehicle.vehicleType}
                                        </td>

                                        <td className="border p-3">
                                            {vehicle.fuelType}
                                        </td>

                                        <td className="border p-3">
                                            {vehicle.mileage}
                                        </td>

                                        <td className="border p-3">
                                            {vehicle.status}
                                        </td>

                                        <td className="border p-3">
                                            {vehicle.lastServiceDate?.substring(0, 10)}
                                        </td>

                                        <td className="border p-3">

                                            <button
                                                onClick={() =>
                                                    navigate(`/vehicles/edit/${vehicle.id}`)
                                                }
                                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mr-2"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(vehicle.id)
                                                }
                                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                )}

            </div>

        </DashboardLayout>
    );
}

export default VehicleList;