function RouteSummary({ result }) {

    if (!result) return null;

    return (

        <div className="grid md:grid-cols-2 gap-6 mt-6">

            <div className="bg-blue-600 text-white rounded-xl p-6 shadow">

                <h2 className="text-xl font-semibold">
                    Total Distance
                </h2>

                <p className="text-4xl mt-4">
                    {result.totalDistance} km
                </p>

            </div>

            <div className="bg-green-600 text-white rounded-xl p-6 shadow">

                <h2 className="text-xl font-semibold">
                    Estimated Time
                </h2>

                <p className="text-4xl mt-4">
                    {result.estimatedTime}
                </p>

            </div>

        </div>

    );

}

export default RouteSummary;