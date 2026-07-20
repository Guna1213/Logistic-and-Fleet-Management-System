import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/ui/DashboardCard";

import {
    getDashboardSummary,
    getVehicleStatus,
    getDeliveryStatus,
    getMaintenanceCost,
    getMonthlyDeliveries
} from "../../services/analyticsService";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";

const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#14B8A6"
];

function Analytics() {

    const [summary, setSummary] = useState({});

    const [vehicleStatus, setVehicleStatus] = useState([]);

    const [deliveryStatus, setDeliveryStatus] = useState([]);

    const [maintenanceCost, setMaintenanceCost] = useState([]);

    const [monthlyDeliveries, setMonthlyDeliveries] = useState([]);

    useEffect(() => {

        loadAnalytics();

    }, []);

    const loadAnalytics = async () => {

        try {

            const dashboard = await getDashboardSummary();

            const vehicles = await getVehicleStatus();

            const deliveries = await getDeliveryStatus();

            const maintenance = await getMaintenanceCost();

            const monthly = await getMonthlyDeliveries();

            setSummary(dashboard);

            setVehicleStatus(vehicles);

            setDeliveryStatus(deliveries);

            setMaintenanceCost(maintenance);

            setMonthlyDeliveries(monthly);

        }
        catch (error) {

            console.error(error);

            alert("Failed to load Analytics.");

        }

    };

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">
                Analytics Dashboard
            </h1>

            {/* KPI Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">

                <DashboardCard
                    title="🚚 Vehicles"
                    value={summary.totalVehicles}
                />

                <DashboardCard
                    title="👨 Drivers"
                    value={summary.totalDrivers}
                />

                <DashboardCard
                    title="📦 Deliveries"
                    value={summary.totalDeliveries}
                />

                <DashboardCard
                    title="🔧 Maintenance"
                    value={summary.totalMaintenanceLogs}
                />

                <DashboardCard
                    title="🚛 Active Vehicles"
                    value={summary.activeVehicles}
                />

                <DashboardCard
                    title="🛠 Maintenance Vehicles"
                    value={summary.maintenanceVehicles}
                />

                <DashboardCard
                    title="📦 Pending"
                    value={summary.pendingDeliveries}
                />

                <DashboardCard
                    title="🚚 In Transit"
                    value={summary.inTransitDeliveries}
                />

                <DashboardCard
                    title="✅ Delivered"
                    value={summary.deliveredDeliveries}
                />

                <DashboardCard
                    title="💰 Cost"
                    value={`₹${summary.totalMaintenanceCost ?? 0}`}
                />

            </div>

            {/* Charts */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Vehicle Status */}

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Vehicle Status
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <PieChart>

                            <Pie
                                data={vehicleStatus}
                                dataKey="count"
                                nameKey="status"
                                outerRadius={110}
                                label
                            >

                                {vehicleStatus.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                {/* Delivery Status */}

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Delivery Status
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <BarChart data={deliveryStatus}>

                            <CartesianGrid strokeDasharray="3 3"/>

                            <XAxis dataKey="status"/>

                            <YAxis/>

                            <Tooltip/>

                            <Legend/>

                            <Bar
                                dataKey="count"
                                fill="#3B82F6"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* Maintenance Cost */}

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Monthly Maintenance Cost
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <LineChart data={maintenanceCost}>

                            <CartesianGrid strokeDasharray="3 3"/>

                            <XAxis dataKey="month"/>

                            <YAxis/>

                            <Tooltip/>

                            <Legend/>

                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#10B981"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* Monthly Deliveries */}

                <div className="bg-white rounded-xl shadow p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Monthly Deliveries
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <AreaChart data={monthlyDeliveries}>

                            <CartesianGrid strokeDasharray="3 3"/>

                            <XAxis dataKey="month"/>

                            <YAxis/>

                            <Tooltip/>

                            <Legend/>

                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#F59E0B"
                                fill="#FDE68A"
                            />

                        </AreaChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </DashboardLayout>

    );

}

export default Analytics;