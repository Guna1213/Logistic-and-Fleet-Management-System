import { useEffect, useState } from "react";
import { getVehicleDropdown } from "../../services/vehicleService";
import { getDriverDropdown } from "../../services/driverService";

function DeliveryForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {

    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);

    useEffect(() => {
        loadDropdowns();
    }, []);

    const loadDropdowns = async () => {
        try {

            const vehicleData = await getVehicleDropdown();
            const driverData = await getDriverDropdown();

            setVehicles(vehicleData);
            setDrivers(driverData);

        } catch (error) {

            console.error("Error loading dropdowns:", error);

        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow space-y-4"
        >

            {/* Pickup Address */}
            <input
                type="text"
                name="pickupAddress"
                placeholder="Pickup Address"
                value={formData.pickupAddress}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Drop Address */}
            <input
                type="text"
                name="dropAddress"
                placeholder="Drop Address"
                value={formData.dropAddress}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Vehicle Dropdown */}
            <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            >
                <option value="">Select Vehicle</option>

                {vehicles.map((vehicle) => (
                    <option
                        key={vehicle.id}
                        value={vehicle.id}
                    >
                        {vehicle.registrationNo}
                    </option>
                ))}
            </select>

            {/* Driver Dropdown */}
            <select
                name="driverId"
                value={formData.driverId}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            >
                <option value="">Select Driver</option>

                {drivers.map((driver) => (
                    <option
                        key={driver.id}
                        value={driver.id}
                    >
                        {driver.userName ||
                            driver.name ||
                            driver.driverName ||
                            `Driver ${driver.id}`}
                    </option>
                ))}
            </select>

            {/* Status */}
            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>

            {/* Scheduled Date */}
            <div>
                <label className="block mb-2 font-medium">
                    Scheduled Date
                </label>

                <input
                    type="date"
                    name="scheduledDate"
                    value={formData.scheduledDate}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />
            </div>

            {/* Delivered Date */}
            <div>
                <label className="block mb-2 font-medium">
                    Delivered Date (Optional)
                </label>

                <input
                    type="date"
                    name="deliveredDate"
                    value={formData.deliveredDate}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
            >
                {buttonText}
            </button>

        </form>
    );
}

export default DeliveryForm;