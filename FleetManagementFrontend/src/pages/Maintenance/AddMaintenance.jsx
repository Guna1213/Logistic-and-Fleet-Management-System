import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import MaintenanceForm from "./MaintenanceForm";
import { addMaintenance } from "../../services/maintenanceService";

function AddMaintenance() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        vehicleId: "",
        serviceType: "",
        description: "",
        cost: "",
        serviceDate: "",
        nextServiceDate: "",
        status: "Pending"
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const maintenanceData = {
                vehicleId: Number(formData.vehicleId),
                serviceType: formData.serviceType,
                description: formData.description,
                cost: Number(formData.cost),
                serviceDate: formData.serviceDate,
                nextServiceDate: formData.nextServiceDate,
                status: formData.status
            };

            await addMaintenance(maintenanceData);

            alert("Maintenance record added successfully.");

            navigate("/maintenance");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to add maintenance record."
            );

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Add Maintenance
            </h1>

            <MaintenanceForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Add Maintenance"
            />

        </DashboardLayout>

    );
}

export default AddMaintenance;