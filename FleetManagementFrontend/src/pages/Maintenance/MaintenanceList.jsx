import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getMaintenanceLogs,
    deleteMaintenance
} from "../../services/maintenanceService";

function MaintenanceList() {

    const navigate = useNavigate();

    const [maintenanceLogs, setMaintenanceLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadMaintenanceLogs();
    }, []);

    const loadMaintenanceLogs = async () => {

        try {

            const data = await getMaintenanceLogs();

            setMaintenanceLogs(Array.isArray(data) ? data : []);

        } catch (error) {

            console.error(error);

            alert("Failed to load maintenance logs.");

        } finally {

            setLoading(false);

        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this maintenance record?"
        );

        if (!confirmDelete) return;

        try {

            await deleteMaintenance(id);

            alert("Maintenance record deleted successfully.");

            loadMaintenanceLogs();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete maintenance record."
            );

        }

    };

    const filteredLogs = maintenanceLogs.filter(log =>

        (log.serviceType ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (log.description ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (log.status ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (log.vehicleRegistrationNo ?? "")
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Maintenance Management
                </h1>

                <button
                    onClick={() => navigate("/maintenance/add")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    Add Maintenance
                </button>

            </div>

            <div className="mb-5">

                <input
                    type="text"
                    placeholder="Search Vehicle, Service Type, Description or Status..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-lg px-4 py-2 w-full md:w-96"
                />

            </div>

            <div className="bg-white rounded-xl shadow-lg p-5 overflow-x-auto">

                {loading ? (

                    <div className="text-center py-10 text-lg">
                        Loading Maintenance Logs...
                    </div>

                ) : (

                    <table className="w-full border-collapse">

                        <thead>

                            <tr className="bg-gray-100">

                                <th className="border p-3">Vehicle</th>
                                <th className="border p-3">Service Type</th>
                                <th className="border p-3">Description</th>
                                <th className="border p-3">Cost</th>
                                <th className="border p-3">Service Date</th>
                                 <th className="border p-3">Status</th>
                                <th className="border p-3">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredLogs.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center p-6 text-gray-500"
                                    >
                                        No maintenance records found.
                                    </td>

                                </tr>

                            ) : (

                                filteredLogs.map((log) => (

                                    <tr key={log.id}>

                                        <td className="border p-3">
                                            {log.vehicleRegistrationNo}
                                        </td>

                                        <td className="border p-3">
                                            {log.serviceType}
                                        </td>

                                        <td className="border p-3">
                                            {log.description}
                                        </td>

                                        <td className="border p-3">
                                            ₹ {log.cost}
                                        </td>

                                        <td className="border p-3">
                                            {log.serviceDate?.substring(0, 10)}
                                        </td>

                                        

                                        <td className="border p-3">
                                            {log.status}
                                        </td>

                                        <td className="border p-3">

                                            <button
                                                onClick={() => navigate(`/maintenance/edit/${log.id}`)}
                                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mr-2"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(log.id)}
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

export default MaintenanceList;