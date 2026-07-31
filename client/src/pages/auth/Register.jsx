import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  FaUser,
  FaEnvelope,
  FaBuilding,
  FaIdBadge,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { registerApi } from "../../api/authApi.js";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  department: z.string().optional(),
  rollNumber: z.string().optional(),
});

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values) => {
    setLoading(true);
    setServerError("");
    setSuccessMsg("");

    try {
      const { data } = await registerApi(values);

      setSuccessMsg(data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10">

      <div className="w-full max-w-lg rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 shadow-2xl">

        <h1 className="text-3xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-slate-300 mt-2">
          Join CampusHub AI
        </p>

        {serverError && (
          <div className="mt-5 rounded-xl bg-red-500/20 border border-red-500/30 p-3 text-red-200 text-sm">
            {serverError}
          </div>
        )}

        {successMsg && (
          <div className="mt-5 rounded-xl bg-green-500/20 border border-green-500/30 p-3 text-green-200 text-sm">
            {successMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-5"
        >

          {/* Name */}

          <div>

            <label className="text-white text-sm">
              Full Name
            </label>

            <div className="relative mt-2">

              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

              <input
                {...register("name")}
                placeholder="Enter name"
                className="w-full rounded-xl bg-white/5 border border-white/20 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400"
              />

            </div>

            {errors.name && (
              <p className="mt-1 text-red-400 text-sm">
                {errors.name.message}
              </p>
            )}

          </div>

          {/* Email */}

          <div>

            <label className="text-white text-sm">
              Email
            </label>

            <div className="relative mt-2">

              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

              <input
                type="email"
                {...register("email")}
                placeholder="Enter email"
                className="w-full rounded-xl bg-white/5 border border-white/20 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400"
              />

            </div>

            {errors.email && (
              <p className="mt-1 text-red-400 text-sm">
                {errors.email.message}
              </p>
            )}

          </div>
                    {/* Department + Roll Number */}

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="text-white text-sm">
                Department
              </label>

              <div className="relative mt-2">

                <FaBuilding className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

                <input
                  {...register("department")}
                  placeholder="Department"
                  className="w-full rounded-xl bg-white/5 border border-white/20 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400"
                />

              </div>

            </div>

            <div>

              <label className="text-white text-sm">
                Roll Number
              </label>

              <div className="relative mt-2">

                <FaIdBadge className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

                <input
                  {...register("rollNumber")}
                  placeholder="Roll No."
                  className="w-full rounded-xl bg-white/5 border border-white/20 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400"
                />

              </div>

            </div>

          </div>

          {/* Password */}

          <div>

            <label className="text-white text-sm">
              Password
            </label>

            <div className="relative mt-2">

              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Create password"
                className="w-full rounded-xl bg-white/5 border border-white/20 py-3 pl-12 pr-12 text-white outline-none focus:border-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            {errors.password && (
              <p className="mt-1 text-red-400 text-sm">
                {errors.password.message}
              </p>
            )}

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white transition hover:scale-[1.02] hover:shadow-xl disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-6 text-center text-slate-300">

          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;