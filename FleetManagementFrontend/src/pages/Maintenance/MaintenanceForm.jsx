import { useEffect, useState } from "react";
import { getVehicleDropdown } from "../../services/vehicleService";

function MaintenanceForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {

    const [vehicles, setVehicles] = useState([]);

    useEffect(() => {
        loadVehicles();
    }, []);

    const loadVehicles = async () => {
        try {

            const data = await getVehicleDropdown();

            setVehicles(data);

        } catch (error) {

            console.error("Failed to load vehicles.", error);

        }
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-lg space-y-4"
        >

            {/* Vehicle */}
            <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            >
                <option value="">Select Vehicle</option>

                {vehicles.map(vehicle => (

                    <option
                        key={vehicle.id}
                        value={vehicle.id}
                    >
                        {vehicle.registrationNo}
                    </option>

                ))}

            </select>

            {/* Service Type */}
            <input
                type="text"
                name="serviceType"
                placeholder="Service Type"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Description */}
            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                rows="4"
                required
            />

            {/* Cost */}
            <input
                type="number"
                name="cost"
                placeholder="Cost"
                value={formData.cost}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Service Date */}
            <div>

                <label className="block mb-2 font-medium">
                    Service Date
                </label>

                <input
                    type="date"
                    name="serviceDate"
                    value={formData.serviceDate}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />

            </div>

            {/* Next Service Date */}
            <div>

                <label className="block mb-2 font-medium">
                    Next Service Date
                </label>

                <input
                    type="date"
                    name="nextServiceDate"
                    value={formData.nextServiceDate}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />

            </div>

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
                <option value="Completed">Completed</option>
            </select>

            {/* Submit */}
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
            >
                {buttonText}
            </button>

        </form>

    );
}

export default MaintenanceForm;