import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import RouteSummary from "../../components/RouteAI/RouteSummary";
import RouteTable from "../../components/RouteAI/RouteTable";
import RouteMap from "../../components/RouteAI/RouteMap";
import { optimizePendingDeliveries } from "../../services/routeAIService";

function RouteAI() {

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleOptimize = async () => {

        try {

            setLoading(true);

            const response = await optimizePendingDeliveries();

// API now returns an array of vehicles.
// For now display the first vehicle.
setResults(response);

        }
        catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to optimize route."
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <DashboardLayout>

            {/* Header */}

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        🚚 Route Optimization AI
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Google OR-Tools • Python AI • OpenStreetMap
                    </p>

                </div>

                <button
                    onClick={handleOptimize}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-lg transition duration-300 disabled:opacity-50"
                >
                    {loading
                        ? "Optimizing..."
                        : "Optimize Route"}
                </button>

            </div>

            {/* Main Card */}

            <div className="bg-white rounded-xl shadow-lg p-8">

                <h2 className="text-2xl font-semibold text-blue-600 mb-2">
                    Optimize Pending Deliveries
                </h2>

                <p className="text-gray-500">
                    Automatically finds the shortest delivery route using
                    Google OR-Tools and Python AI.
                </p>

                {results.length === 0 && (

                    <div className="mt-10 text-center py-20 border-2 border-dashed rounded-xl">

                        <h3 className="text-2xl font-semibold text-gray-700">
                            🚀 Ready to Optimize
                        </h3>

                        <p className="text-gray-500 mt-4">
                            Click
                            <span className="font-semibold text-blue-600">
                                {" "}Optimize Route{" "}
                            </span>
                            to generate the best delivery sequence.
                        </p>

                    </div>

                )}

                {results.length > 0 && (

    results.map(vehicle => (

        <div
            key={vehicle.vehicleId}
            className="mt-10 bg-gray-50 rounded-xl p-6 shadow"
        >

            <h2 className="text-2xl font-bold text-blue-600">
                🚚 {vehicle.vehicleNo}
            </h2>

            <p className="text-gray-600 mb-4">
                Driver : {vehicle.driverName}
            </p>

            <RouteSummary
                result={vehicle.route}
            />

            <div className="mt-8">

                <h3 className="text-xl font-semibold mb-4">
                    🗺 Live Route Map
                </h3>

                <RouteMap
                    result={vehicle.route}
                />

            </div>

            <div className="mt-8">

                <h3 className="text-xl font-semibold mb-4">
                    📍 Optimized Stops
                </h3>

                <RouteTable
                    result={vehicle.route}
                />

            </div>

        </div>

    ))

)}

            </div>

        </DashboardLayout>

    );

}

export default RouteAI;