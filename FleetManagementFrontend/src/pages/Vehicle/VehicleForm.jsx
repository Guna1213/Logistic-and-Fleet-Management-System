function VehicleForm({
    formData,
    handleChange,
    handleSubmit,
    buttonText
}) {
    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow space-y-4"
        >
            <input
                type="text"
                name="registrationNo"
                placeholder="Registration No"
                value={formData.registrationNo}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            <input
                type="text"
                name="vehicleType"
                placeholder="Vehicle Type"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            <input
                type="text"
                name="fuelType"
                placeholder="Fuel Type"
                value={formData.fuelType}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            <input
                type="number"
                name="mileage"
                placeholder="Mileage"
                value={formData.mileage}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Status Dropdown */}
            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border p-3 rounded"
            >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Maintenance">Maintenance</option>
            </select>

            <input
                type="date"
                name="lastServiceDate"
                value={formData.lastServiceDate}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            <button
                type="submit"
                className="bg-blue-600 text-white px-5 py-3 rounded w-full hover:bg-blue-700"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default VehicleForm;