import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../services/authService";
import { saveToken } from "../../utils/storage";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const result = await login(email, password);

            // Save JWT Token
            saveToken(result.token);

            localStorage.setItem("name", result.name);
            localStorage.setItem("email", result.email);
            localStorage.setItem("role", result.role);

            navigate("/dashboard");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invalid Email or Password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="w-96 bg-white rounded-xl shadow-xl p-8">

                <h1 className="text-3xl font-bold text-center text-blue-600">
                    Fleet Management
                </h1>

                <p className="text-center text-gray-500 mt-2 mb-6">
                    Login to continue
                </p>

                <form onSubmit={handleLogin} className="space-y-4">

                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition duration-300"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                {/* Register Link */}

                <div className="text-center mt-6">

                    <span className="text-gray-600">
                        Don't have an account?
                    </span>

                    <Link
                        to="/register"
                        className="ml-2 text-blue-600 font-semibold hover:underline"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Login;