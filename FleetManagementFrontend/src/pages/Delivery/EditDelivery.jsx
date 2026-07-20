import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DeliveryForm from "./DeliveryForm";
import {
    getDeliveryById,
    updateDelivery
} from "../../services/deliveryService";

function EditDelivery() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        pickupAddress: "",
        dropAddress: "",
        vehicleId: "",
        driverId: "",
        status: "",
        scheduledDate: "",
        deliveredDate: ""
    });

    useEffect(() => {
        loadDelivery();
    }, []);

    const loadDelivery = async () => {

        try {

            const delivery = await getDeliveryById(id);

            setFormData({
                pickupAddress: delivery.pickupAddress,
                dropAddress: delivery.dropAddress,
                vehicleId: delivery.vehicleId,
                driverId: delivery.driverId,
                status: delivery.status,
                scheduledDate: delivery.scheduledDate?.substring(0, 10),
                deliveredDate: delivery.deliveredDate
                    ? delivery.deliveredDate.substring(0, 10)
                    : ""
            });

        }
        catch (error) {

            console.error(error);

            alert("Unable to load delivery.");

            navigate("/deliveries");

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

            await updateDelivery(id, deliveryData);

            alert("Delivery updated successfully.");

            navigate("/deliveries");

        }
        catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update delivery."
            );

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Edit Delivery
            </h1>

            <DeliveryForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Delivery"
            />

        </DashboardLayout>

    );
}

export default EditDelivery;