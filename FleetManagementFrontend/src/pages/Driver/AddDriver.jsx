import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DriverForm from "./DriverForm";
import { addDriver } from "../../services/driverService";

function AddDriver() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId: "",
        licenseNo: "",
        phone: "",
        vehicleId: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target.value === ""
            ? { name: e.target.name, value: "" }
            : e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const driverData = {
                ...formData,
                userId: Number(formData.userId),
                vehicleId:
                    formData.vehicleId === ""
                        ? null
                        : Number(formData.vehicleId)
            };

            await addDriver(driverData);

            alert("Driver added successfully.");

            navigate("/drivers");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to add driver."
            );
        }
    };

    return (
        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Add Driver
            </h1>

            <DriverForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Add Driver"
            />

        </DashboardLayout>
    );
}

export default AddDriver;