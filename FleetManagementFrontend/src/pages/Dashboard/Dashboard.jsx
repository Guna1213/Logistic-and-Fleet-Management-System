import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/ui/DashboardCard";
import { getDashboardSummary } from "../../services/analyticsService";

function Dashboard() {

    const [summary, setSummary] = useState({
        totalVehicles: 0,
        totalDrivers: 0,
        totalDeliveries: 0,
        totalMaintenanceLogs: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const data = await getDashboardSummary();
            setSummary(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <DashboardCard
                    title="🚚 Vehicles"
                    value={summary.totalVehicles}
                    color="bg-blue-600"
                />

                <DashboardCard
                    title="👨 Drivers"
                    value={summary.totalDrivers}
                    color="bg-green-600"
                />

                <DashboardCard
                    title="📦 Deliveries"
                    value={summary.totalDeliveries}
                    color="bg-orange-500"
                />

                <DashboardCard
                    title="🔧 Maintenance"
                    value={summary.totalMaintenanceLogs}
                    color="bg-red-500"
                />

            </div>

        </DashboardLayout>
    );
}

export default Dashboard;