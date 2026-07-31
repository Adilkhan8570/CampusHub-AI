import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useDispatch } from "react-redux";

import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { HiSparkles } from "react-icons/hi2";

import { loginApi } from "../../api/authApi.js";

import { setCredentials } from "../../redux/slices/authSlice.js";

const schema = z.object({
  email: z.string().email("Enter a valid email"),

  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const [serverError, setServerError] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const {
    register,

    handleSubmit,

    formState: { errors },

  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values) => {
    setServerError("");

    setLoading(true);

    try {
      const { data } = await loginApi(values);

      dispatch(
        setCredentials({
          user: data.data.user,
          accessToken: data.data.accessToken,
        })
      );

      navigate("/dashboard");
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
        <div
      className="
      relative
      flex
      min-h-screen
      items-center
      justify-center

      overflow-hidden

      bg-gradient-to-br
      from-[#07172D]
      via-[#0B2447]
      to-[#111827]

      px-5
      py-10
      "
    >

      {/* ================= Background Orbs ================= */}

      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/30 blur-[120px]" />

      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[130px]" />

      <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-indigo-600/20 blur-[150px]" />

      <div className="absolute -bottom-28 right-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />

      {/* Grid Overlay */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.05]

        [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]

        [background-size:45px_45px]
        "
      />

      {/* ================= Login Card ================= */}

      <motion.div

        initial={{
          opacity: 0,
          y: 40,
          scale: 0.96,
        }}

        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}

        transition={{
          duration: 0.7,
        }}

        className="
        relative

        z-10

        w-full
        max-w-md

        overflow-hidden

        rounded-[30px]

        border
        border-white/20

        bg-white/10

        backdrop-blur-2xl

        shadow-[0_25px_70px_rgba(0,0,0,.45)]
        "
      >

        {/* Glow */}

        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-400/20 blur-[90px]" />

        <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-[90px]" />

        <div className="relative z-10 p-8 lg:p-10">

          {/* Logo */}

          <div className="mb-8 flex justify-center">

            <div
              className="
              flex
              h-20
              w-20
              items-center
              justify-center

              rounded-full

              bg-gradient-to-r
              from-blue-600
              via-indigo-600
              to-cyan-500

              text-white

              shadow-2xl
              "
            >
              <HiSparkles className="text-4xl" />
            </div>

          </div>

          {/* Heading */}

          <h1
            className="
            text-center

            text-3xl
            lg:text-4xl

            font-extrabold

            text-white
            "
          >
            Welcome Back 👋
          </h1>

          <p
            className="
            mt-3

            text-center

            text-sm

            leading-6

            text-slate-300
            "
          >
            Sign in to continue your CampusHub AI journey.
          </p>

          {/* Server Error */}

          {serverError && (

            <div
              className="
              mt-8

              rounded-2xl

              border
              border-red-500/30

              bg-red-500/10

              px-5
              py-4

              text-sm

              text-red-300
              "
            >
              {serverError}
            </div>

          )}

          {/* Form */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-6"
          >
                        {/* ================= Email ================= */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Email Address
              </label>

              <div className="group relative">

                <FaEnvelope
                  className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2

                  text-slate-400

                  transition-all
                  duration-300

                  group-focus-within:text-cyan-400
                  "
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                  className="
                  w-full

                  rounded-2xl

                  border
                  border-white/15

                  bg-white/10

                  py-4
                  pl-14
                  pr-5

                  text-white

                  placeholder:text-slate-400

                  backdrop-blur-xl

                  transition-all
                  duration-300

                  focus:border-cyan-400
                  focus:bg-white/15
                  focus:outline-none
                  focus:ring-4
                  focus:ring-cyan-500/20
                  "
                />

              </div>

              {errors.email && (

                <p className="mt-2 text-sm text-red-400">
                  {errors.email.message}
                </p>

              )}

            </div>

            {/* ================= Password ================= */}

            <div>

              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Password
              </label>

              <div className="group relative">

                <FaLock
                  className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2

                  text-slate-400

                  transition-all
                  duration-300

                  group-focus-within:text-cyan-400
                  "
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  {...register("password")}
                  className="
                  w-full

                  rounded-2xl

                  border
                  border-white/15

                  bg-white/10

                  py-4
                  pl-14
                  pr-14

                  text-white

                  placeholder:text-slate-400

                  backdrop-blur-xl

                  transition-all
                  duration-300

                  focus:border-cyan-400
                  focus:bg-white/15
                  focus:outline-none
                  focus:ring-4
                  focus:ring-cyan-500/20
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="
                  absolute
                  right-5
                  top-1/2
                  -translate-y-1/2

                  text-slate-400

                  transition-all
                  duration-300

                  hover:text-cyan-400
                  "
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              {errors.password && (

                <p className="mt-2 text-sm text-red-400">
                  {errors.password.message}
                </p>

              )}

            </div>

            {/* Forgot Password */}

            <div className="flex justify-end">

              <Link
                to="/forgot-password"
                className="
                text-sm

                font-medium

                text-cyan-300

                transition-all
                duration-300

                hover:text-cyan-200
                hover:underline
                "
              >
                Forgot Password?
              </Link>

            </div>
                        {/* ================= Sign In Button ================= */}

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              type="submit"
              disabled={loading}
              className="
              group

              relative

              flex
              w-full
              items-center
              justify-center

              overflow-hidden

              rounded-2xl

              bg-gradient-to-r
              from-blue-600
              via-indigo-600
              to-cyan-500

              py-4

              font-bold

              text-white

              shadow-[0_15px_40px_rgba(37,99,235,.45)]

              transition-all
              duration-500

              hover:shadow-[0_20px_55px_rgba(20,184,166,.55)]

              disabled:cursor-not-allowed
              disabled:opacity-70
              "
            >

              {/* Shine Effect */}

              <span
                className="
                absolute
                left-[-120%]
                top-0

                h-full
                w-1/2

                -skew-x-12

                bg-white/20

                transition-all
                duration-1000

                group-hover:left-[140%]
                "
              />

              {loading ? (

                <div className="flex items-center gap-3">

                  <div
                    className="
                    h-5
                    w-5

                    animate-spin

                    rounded-full

                    border-2
                    border-white/30
                    border-t-white
                    "
                  />

                  Signing In...

                </div>

              ) : (

                "Sign In"

              )}

            </motion.button>

          </form>

          {/* Divider */}

          <div className="my-8 flex items-center">

            <div className="h-px flex-1 bg-white/10"></div>

            <span className="px-4 text-xs uppercase tracking-widest text-slate-400">
              CampusHub AI
            </span>

            <div className="h-px flex-1 bg-white/10"></div>

          </div>

          {/* Register */}

          <p className="text-center text-sm text-slate-300">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="
              font-bold

              text-cyan-300

              transition-all
              duration-300

              hover:text-cyan-200
              hover:underline
              "
            >
              Create Account
            </Link>

          </p>

        </div>

      </motion.div>

    </div>

  );

};

export default Login;