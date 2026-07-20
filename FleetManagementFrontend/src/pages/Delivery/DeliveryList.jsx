import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
    getDeliveries,
    deleteDelivery
} from "../../services/deliveryService";

function DeliveryList() {

    const navigate = useNavigate();

    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadDeliveries();
    }, []);

    const loadDeliveries = async () => {
        try {

            const data = await getDeliveries();

            setDeliveries(data);

        } catch (error) {

            console.error(error);

            alert("Failed to load deliveries.");

        } finally {

            setLoading(false);

        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this delivery?"
        );

        if (!confirmDelete) return;

        try {

            await deleteDelivery(id);

            alert("Delivery deleted successfully.");

            loadDeliveries();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete delivery."
            );

        }
    };

const filteredDeliveries = deliveries.filter((delivery) =>

    delivery.pickupAddress
        .toLowerCase()
        .includes(search.toLowerCase()) ||

    delivery.dropAddress
        .toLowerCase()
        .includes(search.toLowerCase()) ||

    delivery.vehicleRegistrationNo
        .toLowerCase()
        .includes(search.toLowerCase()) ||

    delivery.driverName
        .toLowerCase()
        .includes(search.toLowerCase()) ||

    delivery.status
        .toLowerCase()
        .includes(search.toLowerCase())

);

    

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Delivery Management
                </h1>

                <button
                    onClick={() => navigate("/deliveries/add")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    Add Delivery
                </button>

            </div>

            <div className="mb-5">

                <input
                    type="text"
                    placeholder="Search Pickup, Drop, Vehicle, Driver or Status..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-lg px-4 py-2 w-full md:w-96"
                />

            </div>

            <div className="bg-white rounded-xl shadow-lg p-5 overflow-x-auto">

                {loading ? (

                    <div className="text-center py-10 text-lg">
                        Loading Deliveries...
                    </div>

                ) : (

                    <table className="w-full border-collapse">

                        <thead>

                            <tr className="bg-gray-100">

                                <th className="border p-3">Pickup</th>
                                <th className="border p-3">Drop</th>
                                <th className="border p-3">Vehicle</th>
<th className="border p-3">Driver</th>
                                <th className="border p-3">Status</th>
                                <th className="border p-3">Scheduled</th>
                                <th className="border p-3">Delivered</th>
                                <th className="border p-3">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredDeliveries.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center p-6 text-gray-500"
                                    >
                                        No deliveries found.
                                    </td>

                                </tr>

                            ) : (

                                filteredDeliveries.map((delivery) => (

                                    <tr key={delivery.id}>

                                        <td className="border p-3">
                                            {delivery.pickupAddress}
                                        </td>

                                        <td className="border p-3">
                                            {delivery.dropAddress}
                                        </td>
<td className="border p-3">
    {delivery.vehicleRegistrationNo}
</td>

<td className="border p-3">
    {delivery.driverName}
</td>

                                        <td className="border p-3">
                                            {delivery.status}
                                        </td>

                                        <td className="border p-3">
                                            {delivery.scheduledDate?.substring(0, 10)}
                                        </td>

                                        <td className="border p-3">
                                            {
                                                delivery.deliveredDate
                                                    ? delivery.deliveredDate.substring(0, 10)
                                                    : "-"
                                            }
                                        </td>

                                        <td className="border p-3">

                                            <button
                                                onClick={() =>
                                                    navigate(`/deliveries/edit/${delivery.id}`)
                                                }
                                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mr-2"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(delivery.id)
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

export default DeliveryList;