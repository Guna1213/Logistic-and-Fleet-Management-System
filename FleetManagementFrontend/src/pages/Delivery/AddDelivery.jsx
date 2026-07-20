import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DeliveryForm from "./DeliveryForm";
import { addDelivery } from "../../services/deliveryService";

function AddDelivery() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        pickupAddress: "",
        dropAddress: "",
        vehicleId: "",
        driverId: "",
        status: "Pending",
        scheduledDate: "",
        deliveredDate: ""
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

            const deliveryData = {
                pickupAddress: formData.pickupAddress,
                dropAddress: formData.dropAddress,
                vehicleId: Number(formData.vehicleId),
                driverId: Number(formData.driverId),
                status: formData.status,
                scheduledDate: formData.scheduledDate,
                deliveredDate:
                    formData.deliveredDate === ""
                        ? null
                        : formData.deliveredDate
            };

            await addDelivery(deliveryData);

            alert("Delivery added successfully.");

            navigate("/deliveries");

        }
        catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to add delivery."
            );

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Add Delivery
            </h1>

            <DeliveryForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Add Delivery"
            />

        </DashboardLayout>

    );
}

export default AddDelivery;