import { NavLink, useNavigate } from "react-router-dom";
import {
    FaHome,
    FaTruck,
    FaUserTie,
    FaBox,
    FaTools,
    FaChartBar,
    FaRoute,
    FaSignOutAlt,
    FaMapMarkedAlt
} from "react-icons/fa";
import { FaRobot } from "react-icons/fa";
function Sidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("name");
        localStorage.removeItem("email");
        localStorage.removeItem("role");

        navigate("/login", { replace: true });

    };

    const menuClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            isActive
                ? "bg-blue-600 text-white font-semibold shadow-lg"
                : "text-white hover:bg-blue-700"
        }`;

    return (

        <aside className="w-72 bg-blue-900 text-white min-h-screen flex flex-col shadow-xl">

            {/* Logo */}

            <div className="p-8 border-b border-blue-700">

                <h1 className="text-4xl font-bold text-center">
                    Fleet
                </h1>

                <h2 className="text-4xl font-bold text-center">
                    Management
                </h2>

                <p className="text-center text-blue-200 mt-3">
                    Logistics System
                </p>

            </div>

            {/* Menu */}

            <nav className="flex-1 px-5 py-6 space-y-3">

                <NavLink
                    to="/dashboard"
                    className={menuClass}
                >
                    <FaHome size={18} />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/vehicles"
                    className={menuClass}
                >
                    <FaTruck size={18} />
                    Vehicles
                </NavLink>

                <NavLink
                    to="/drivers"
                    className={menuClass}
                >
                    <FaUserTie size={18} />
                    Drivers
                </NavLink>

                <NavLink
                    to="/deliveries"
                    className={menuClass}
                >
                    <FaBox size={18} />
                    Deliveries
                </NavLink>

                <NavLink
                    to="/maintenance"
                    className={menuClass}
                >
                    <FaTools size={18} />
                    Maintenance
                </NavLink>

                <NavLink
                    to="/analytics"
                    className={menuClass}
                >
                    <FaChartBar size={18} />
                    Analytics
                </NavLink>

                <NavLink
                    to="/route"
                    className={menuClass}
                >
                    <FaRoute size={18} />
                    Route AI
                </NavLink>
                <NavLink
    to="/tracking"
    className={menuClass}
>
    <FaMapMarkedAlt size={18} />
    Live Tracking
</NavLink>
                <NavLink
    to="/chat"
    className={menuClass}
>
    <FaRobot size={18} />
    AI Chatbot
</NavLink>

            </nav>

            {/* User */}

            <div className="border-t border-blue-700 p-5">

                <div className="mb-5">

                    <p className="text-blue-200 text-sm">
                        Logged in as
                    </p>

                    <p className="font-bold text-xl">
                        {localStorage.getItem("name") || "Admin"}
                    </p>

                    <p className="text-blue-200 text-sm mt-1">
                        {localStorage.getItem("role")}
                    </p>

                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold"
                >
                    <FaSignOutAlt />
                    Logout
                </button>

            </div>

        </aside>

    );

}

export default Sidebar;