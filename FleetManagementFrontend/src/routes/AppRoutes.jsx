import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";

import VehicleList from "../pages/Vehicle/VehicleList";
import AddVehicle from "../pages/Vehicle/AddVehicle";
import EditVehicle from "../pages/Vehicle/EditVehicle";

import DriverList from "../pages/Driver/DriverList";
import AddDriver from "../pages/Driver/AddDriver";
import EditDriver from "../pages/Driver/EditDriver";

import DeliveryList from "../pages/Delivery/DeliveryList";
import AddDelivery from "../pages/Delivery/AddDelivery";
import EditDelivery from "../pages/Delivery/EditDelivery";

import MaintenanceList from "../pages/Maintenance/MaintenanceList";
import AddMaintenance from "../pages/Maintenance/AddMaintenance";
import EditMaintenance from "../pages/Maintenance/EditMaintenance";

import Analytics from "../pages/Analytics/Analytics";
import RouteAI from "../pages/RouteAI/RouteAI";
import LiveTracking from "../pages/Tracking/LiveTracking";
import Chat from "../pages/Chat/Chat";
function AppRoutes() {
    return (
        <BrowserRouter>

            <Routes>

                {/* Login */}

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Dashboard */}

                <Route path="/dashboard" element={<Dashboard />} />

                {/* Vehicles */}

                <Route path="/vehicles" element={<VehicleList />} />
                <Route path="/vehicles/add" element={<AddVehicle />} />
                <Route path="/vehicles/edit/:id" element={<EditVehicle />} />

                {/* Drivers */}

                <Route path="/drivers" element={<DriverList />} />
                <Route path="/drivers/add" element={<AddDriver />} />
                <Route path="/drivers/edit/:id" element={<EditDriver />} />

                {/* Deliveries */}

                <Route path="/deliveries" element={<DeliveryList />} />
                <Route path="/deliveries/add" element={<AddDelivery />} />
                <Route path="/deliveries/edit/:id" element={<EditDelivery />} />

                {/* Maintenance */}

                <Route path="/maintenance" element={<MaintenanceList />} />
                <Route path="/maintenance/add" element={<AddMaintenance />} />
                <Route path="/maintenance/edit/:id" element={<EditMaintenance />} />

                {/* Analytics */}

                <Route path="/analytics" element={<Analytics />} />

                <Route path="/route" element={<RouteAI />} />

                <Route
    path="/tracking"
    element={<LiveTracking />}
/>
<Route
    path="/chat"
    element={<Chat />}
/>
            </Routes>

        </BrowserRouter>
    );
}

export default AppRoutes;