function RouteTable({ result }) {

    if (!result) return null;

    return (

        <div className="mt-8 bg-white rounded-xl shadow">

            <table className="w-full">

                <thead className="bg-blue-600 text-white">

                    <tr>

                        <th className="p-4">Stop</th>

                        <th className="p-4">Location</th>

                        <th className="p-4">Latitude</th>

                        <th className="p-4">Longitude</th>

                    </tr>

                </thead>

                <tbody>

                    {result.optimizedRoute.map((stop, index) => (

                        <tr
                            key={stop.id}
                            className="border-b text-center"
                        >

                            <td className="p-4">
                                {index + 1}
                            </td>

                            <td className="p-4">
                                {stop.name}
                            </td>

                            <td className="p-4">
                                {stop.x.toFixed(5)}
                            </td>

                            <td className="p-4">
                                {stop.y.toFixed(5)}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default RouteTable;