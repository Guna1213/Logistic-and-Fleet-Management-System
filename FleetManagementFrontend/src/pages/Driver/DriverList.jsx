import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getDrivers,
    deleteDriver
} from "../../services/driverService";

function DriverList() {

    const navigate = useNavigate();

    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadDrivers();
    }, []);

    const loadDrivers = async () => {
        try {
            const data = await getDrivers();
            setDrivers(data);
        }
        catch (error) {
            console.error(error);
            alert("Failed to load drivers.");
        }
        finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this driver?"
        );

        if (!confirmDelete) return;

        try {

            await deleteDriver(id);

            alert("Driver deleted successfully.");

            loadDrivers();

        }
        catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete driver."
            );

        }
    };

const filteredDrivers = drivers
    .filter(driver =>
        driver.licenseNo
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        driver.phone
            .toLowerCase()
            .includes(search.toLowerCase())
    )
    .sort((a, b) => a.userId - b.userId);

    return (
        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Driver Management
                </h1>

                <button
                    onClick={() => navigate("/drivers/add")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    Add Driver
                </button>

            </div>

            <div className="mb-5">

                <input
                    type="text"
                    placeholder="Search by License No or Phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-lg px-4 py-2 w-full md:w-96"
                />

            </div>

            <div className="bg-white rounded-xl shadow-lg p-5 overflow-x-auto">

                {loading ? (

                    <div className="text-center py-10 text-lg">
                        Loading Drivers...
                    </div>

                ) : (

                    <table className="w-full border-collapse">

                        <thead>

                            <tr className="bg-gray-100">

                                <th className="border p-3">User ID</th>
                                <th className="border p-3">License No</th>
                                <th className="border p-3">Phone</th>
                                <th className="border p-3">Vehicle ID</th>
                                <th className="border p-3">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredDrivers.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center p-6 text-gray-500"
                                    >
                                        No drivers found.
                                    </td>

                                </tr>

                            ) : (

                                filteredDrivers.map((driver) => (

                                    <tr key={driver.id}>

                                        <td className="border p-3">
                                            {driver.userId}
                                        </td>

                                        <td className="border p-3">
                                            {driver.licenseNo}
                                        </td>

                                        <td className="border p-3">
                                            {driver.phone}
                                        </td>

                                        <td className="border p-3">
                                            {driver.vehicleId ?? "-"}
                                        </td>

                                        <td className="border p-3">

                                            <button
                                                onClick={() =>
                                                    navigate(`/drivers/edit/${driver.id}`)
                                                }
                                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mr-2"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(driver.id)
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

export default DriverList;