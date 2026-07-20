import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import TrackingMap from "../../components/Tracking/TrackingMap";
import VehicleCard from "../../components/Tracking/VehicleCard";
import FuelCard from "../../components/Tracking/FuelCard";
import AIRecommendationCard from "../../components/Tracking/AIRecommendationCard";

import {
    getLiveTracking
} from "../../services/trackingService";

function LiveTracking() {

    const [vehicles, setVehicles] = useState([]);

    const loadTracking = async () => {

        try {

            const data = await getLiveTracking();

            setVehicles(data);

        }
        catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        loadTracking();

        const timer = setInterval(() => {

            loadTracking();

        }, 5000);

        return () => clearInterval(timer);

    }, []);

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">
                📍 Live Fleet Tracking
            </h1>

            {

                vehicles.map(vehicle => (

                    <div
                        key={vehicle.vehicleId}
                        className="bg-white rounded-xl shadow-lg p-6 mb-10"
                    >

                        {/* Vehicle Information */}

                        <VehicleCard
                            vehicle={vehicle}
                        />

                        {/* Live Map */}

                        <div className="mt-6">

                            <TrackingMap
                                vehicles={[vehicle]}
                            />

                        </div>

                        {/* Fuel & AI */}

                        <div className="grid md:grid-cols-2 gap-6 mt-6">

                            <FuelCard
                                fuel={vehicle.fuelRecommendation}
                            />

                            <AIRecommendationCard
                                ai={vehicle.aiRecommendation}
                            />

                        </div>

                    </div>

                ))

            }

        </DashboardLayout>

    );

}

export default LiveTracking;