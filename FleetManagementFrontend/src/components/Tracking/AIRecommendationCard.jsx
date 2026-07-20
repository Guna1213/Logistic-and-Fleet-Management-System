function AIRecommendationCard({ ai }) {

    return (

        <div className="bg-blue-600 text-white rounded-xl p-5 shadow">

            <h2 className="text-xl font-bold">

                🤖 AI Recommendation

            </h2>

            <p className="mt-4">

                Route :
                {ai.routeEfficiency}

            </p>

            <p>

                Fuel Saving :
                {ai.fuelSaving}

            </p>

            <p>

                ETA :
                {ai.etaImprovement}

            </p>

            <p>

                Traffic :
                {ai.trafficPrediction}

            </p>

            <p>

                Departure :
                {ai.suggestedDeparture}

            </p>

        </div>

    );

}

export default AIRecommendationCard;