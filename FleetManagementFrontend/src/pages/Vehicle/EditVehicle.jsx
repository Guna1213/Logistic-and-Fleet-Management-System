import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import VehicleForm from "./VehicleForm";
import {
    getVehicleById,
    updateVehicle
} from "../../services/vehicleService";

function EditVehicle() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        registrationNo: "",
        vehicleType: "",
        fuelType: "",
        mileage: "",
        status: "",
        lastServiceDate: ""
    });

    useEffect(() => {
        loadVehicle();
    }, []);

    const loadVehicle = async () => {
        try {
            const vehicle = await getVehicleById(id);

            setFormData({
    registrationNo: vehicle.registrationNo,
    vehicleType: vehicle.vehicleType,
    fuelType: vehicle.fuelType,
    mileage: vehicle.mileage,
    status: vehicle.status,
    lastServiceDate: vehicle.lastServiceDate.substring(0, 10)
});

        } catch (error) {
            alert("Unable to load vehicle.");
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
            await updateVehicle(id, formData);

            alert("Vehicle Updated Successfully");

            navigate("/vehicles");

        } catch (error) {
            alert(error.response?.data?.message || "Update Failed");
        }
    };

    return (
        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Edit Vehicle
            </h1>

            <VehicleForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Vehicle"
            />

        </DashboardLayout>
    );
}

export default EditVehicle;