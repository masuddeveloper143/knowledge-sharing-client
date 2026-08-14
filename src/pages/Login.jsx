import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../providers/AuthProvider";

const Login = () => {
  const {
    loginUser,
    loginWithGoogle,
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  // Email/password login
  const handleLogin = async (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      setLoading(true);

      await loginUser(email, password);

      toast.success("Login successful!");

      navigate(from, {
        replace: true,
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await loginWithGoogle();

      toast.success("Google login successful!");

      navigate(from, {
        replace: true,
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Google login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 md:p-8">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue sharing knowledge
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px bg-gray-300 flex-1"></div>

          <span className="text-gray-400">
            OR
          </span>

          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        {/* Google */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full border rounded-lg py-3 flex items-center justify-center gap-3 font-medium disabled:opacity-50"
        >
          <FcGoogle className="text-xl" />

          Continue with Google
        </button>

        <p className="text-center mt-5 text-gray-600">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-semibold text-blue-600"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;