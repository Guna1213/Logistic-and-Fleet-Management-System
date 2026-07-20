function DriverForm({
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
            {/* User ID */}
            <input
                type="number"
                name="userId"
                placeholder="User ID"
                value={formData.userId}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* License Number */}
            <input
                type="text"
                name="licenseNo"
                placeholder="License Number"
                value={formData.licenseNo}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Phone */}
            <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border p-3 rounded"
                required
            />

            {/* Vehicle ID */}
            <input
                type="number"
                name="vehicleId"
                placeholder="Vehicle ID (Optional)"
                value={formData.vehicleId}
                onChange={handleChange}
                className="w-full border p-3 rounded"
            />

            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default DriverForm;