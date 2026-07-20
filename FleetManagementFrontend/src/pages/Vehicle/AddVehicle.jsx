import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import VehicleForm from "./VehicleForm";
import { addVehicle } from "../../services/vehicleService";

function AddVehicle() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    registrationNo: "",
    vehicleType: "",
    fuelType: "",
    mileage: "",
    status: "Active",
    lastServiceDate: ""
});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addVehicle(formData);

            alert("Vehicle Added Successfully");

            navigate("/vehicles");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to add vehicle.");
        }
    };

    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-6">
                Add Vehicle
            </h1>

            <VehicleForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Add Vehicle"
            />
        </DashboardLayout>
    );
}

export default AddVehicle;