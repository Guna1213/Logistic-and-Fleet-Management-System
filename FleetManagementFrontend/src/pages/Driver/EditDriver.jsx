import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DriverForm from "./DriverForm";
import {
    getDriverById,
    updateDriver
} from "../../services/driverService";

function EditDriver() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId: "",
        licenseNo: "",
        phone: "",
        vehicleId: ""
    });

    useEffect(() => {
        loadDriver();
    }, []);

    const loadDriver = async () => {
        try {

            const driver = await getDriverById(id);

            setFormData({
                userId: driver.userId,
                licenseNo: driver.licenseNo,
                phone: driver.phone,
                vehicleId: driver.vehicleId ?? ""
            });

        } catch (error) {

            console.error(error);

            alert("Unable to load driver.");

            navigate("/drivers");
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

            const driverData = {
                ...formData,
                userId: Number(formData.userId),
                vehicleId:
                    formData.vehicleId === ""
                        ? null
                        : Number(formData.vehicleId)
            };

            await updateDriver(id, driverData);

            alert("Driver updated successfully.");

            navigate("/drivers");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update driver."
            );

        }
    };

    return (
        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Edit Driver
            </h1>

            <DriverForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Driver"
            />

        </DashboardLayout>
    );
}

export default EditDriver;