
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const demoAccounts = [
  {
    email: "customer@test.com",
    password: "Demo@123",
    role: "CUSTOMER",
    dashboard: "/dashboard",
  },
  {
    email: "staff@test.com",
    password: "Demo@123",
    role: "STAFF",
    dashboard: "/admin",
  },
  {
    email: "admin@test.com",
    password: "Demo@123",
    role: "ADMIN",
    dashboard: "/admin",
  },
];

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const account = demoAccounts.find(
      (user) =>
        user.email === email.trim().toLowerCase() &&
        user.password === password
    );

    if (!account) {
      setErrors({
        general: "Invalid email or password. Please try again.",
      });
      setLoading(false);
      return;
    }

    // Store demo authentication information
    localStorage.setItem("userRole", account.role);
    localStorage.setItem("userEmail", account.email);
    localStorage.setItem("isLoggedIn", "true");


    // Navigate according to the user's role
    navigate(account.dashboard);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700">
            Smart Parking
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* General Error */}
          {errors.general && (
            <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
              {errors.general}
            </div>
          )}

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({});
              }}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({});
              }}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>

        {/* Demo Credentials */}
        <div className="mt-8 bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-2">
            Demo Login Credentials
          </h3>

          <p className="text-sm text-gray-600">
            Customer: customer@test.com
          </p>

          <p className="text-sm text-gray-600">
            Staff: staff@test.com
          </p>

          <p className="text-sm text-gray-600">
            Admin: admin@test.com
          </p>

          <p className="text-sm text-gray-600 mt-2">
            Password for all: Demo@123
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
