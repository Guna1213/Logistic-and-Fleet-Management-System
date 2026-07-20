function FuelCard({ fuel }) {

    return (

        <div className="bg-green-600 text-white rounded-xl p-5 shadow">

            <h2 className="text-xl font-bold">

                ⛽ Fuel Recommendation

            </h2>

            <p className="mt-4">

                Fuel Required :
                {fuel.fuelRequired} L

            </p>

            <p>

                Estimated Cost :
                ₹{fuel.estimatedFuelCost}

            </p>

            <p>

                CO₂ :
                {fuel.carbonEmission} kg

            </p>

        </div>

    );

}

export default FuelCard;