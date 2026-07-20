function DashboardCard({ title, value }) {

    return (

        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

            <h3 className="text-gray-500 font-semibold text-lg">
                {title}
            </h3>

            <h2 className="text-4xl font-bold text-blue-600 mt-4">
                {value}
            </h2>

        </div>

    );

}

export default DashboardCard;