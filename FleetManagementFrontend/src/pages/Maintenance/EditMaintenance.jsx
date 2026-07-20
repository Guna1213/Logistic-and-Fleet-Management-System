import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import MaintenanceForm from "./MaintenanceForm";
import {
    getMaintenanceById,
    updateMaintenance
} from "../../services/maintenanceService";

function EditMaintenance() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        vehicleId: "",
        serviceType: "",
        description: "",
        cost: "",
        serviceDate: "",
        nextServiceDate: "",
        status: ""
    });

    useEffect(() => {
        loadMaintenance();
    }, []);

    const loadMaintenance = async () => {

        try {

            const maintenance = await getMaintenanceById(id);

            setFormData({
                vehicleId: maintenance.vehicleId,
                serviceType: maintenance.serviceType,
                description: maintenance.description,
                cost: maintenance.cost,
                serviceDate: maintenance.serviceDate?.substring(0, 10),
                nextServiceDate: maintenance.nextServiceDate?.substring(0, 10),
                status: maintenance.status
            });

        } catch (error) {

            console.error(error);

            alert("Unable to load maintenance record.");

            navigate("/maintenance");

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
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

            await updateMaintenance(id, maintenanceData);

            alert("Maintenance record updated successfully.");

            navigate("/maintenance");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update maintenance record."
            );

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Edit Maintenance
            </h1>

            <MaintenanceForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Maintenance"
            />

        </DashboardLayout>

    );
}

export default EditMaintenance;