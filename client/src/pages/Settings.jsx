import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Lock,
  Bell,
  Moon,
  LogOut,
  Trash2,
  Save,
  ShieldCheck,
  Settings as SettingsIcon,
} from "lucide-react";

import { toast } from "react-toastify";
import axios from "../api/axiosInstance";
import { useDispatch } from "react-redux";
import {
  logout,
  setUser,
} from "../redux/slices/authSlice.js";

const Settings = () => {
  const dispatch = useDispatch();
  const [profileLoading, setProfileLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    department: "",
    rollNumber: "",
  });

  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [darkMode, setDarkMode] = useState(false);

  const [notifications, setNotifications] = useState(true);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get("/users/me");

        console.log("PROFILE API RESPONSE =>", data);

        setProfile({
          name: data.data.name || "",
          department: data.data.department || "",
          rollNumber: data.data.rollNumber || "",
        });

      } catch (error) {
        console.log(error);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);
  const containerVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
    },

    visible: {
      opacity: 1,
      scale: 1,

      transition: {
        duration: 0.4,
      },
    },
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.put(
        "/users/update",
        profile
      );

      toast.success(res.data.message);
      dispatch(setUser(res.data.data));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        "Unable to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.put(
        "/users/change-password",
        password
      );

      toast.success(
        res.data.message || "Password Changed"
      );

      setPassword({
        oldPassword: "",
        newPassword: "",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        "Unable to change password"
      );
    } finally {
      setLoading(false);
    }
  };

  const logoutAccount = async () => {
    try {
      await axios.post(
        "/api/users/logout",
        {},
        {
          withCredentials: true,
        }
      );

      dispatch(logout());

      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Logout failed");
    }
  };
  if (profileLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <h2 className="text-2xl font-bold">
          Loading Profile...
        </h2>
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-6xl px-6 py-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        variants={itemVariants}
        className="mb-10 flex items-center gap-3"
      >
        <SettingsIcon
          size={34}
          className="text-blue-600"
        />

        <div>
          <h1 className="text-4xl font-bold">
            Settings
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your account preferences
          </p>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* Profile Settings */}

        <motion.div
          variants={itemVariants}
          className="rounded-3xl border bg-white p-8 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-3">
            <User className="text-blue-600" />

            <h2 className="text-2xl font-semibold">
              Profile
            </h2>
          </div>

          <form
            onSubmit={updateProfile}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block font-medium">
                Full Name
              </label>

              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Department
              </label>

              <input
                type="text"
                value={profile.department}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    department: e.target.value,
                  })
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Department"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Roll Number
              </label>

              <input
                type="text"
                value={profile.rollNumber}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    rollNumber: e.target.value,
                  })
                }
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Roll Number"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={18} />

              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>
          </form>
        </motion.div>

        {/* Password */}

        <motion.div
          variants={itemVariants}
          className="rounded-3xl border bg-white p-8 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-3">
            <Lock className="text-purple-600" />

            <h2 className="text-2xl font-semibold">
              Security
            </h2>
          </div>

          <form
            onSubmit={changePassword}
            className="space-y-5"
          >
            <input
              type="password"
              placeholder="Current Password"
              value={password.oldPassword}
              onChange={(e) =>
                setPassword({
                  ...password,
                  oldPassword: e.target.value,
                })
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-purple-500"
            />

            <input
              type="password"
              placeholder="New Password"
              value={password.newPassword}
              onChange={(e) =>
                setPassword({
                  ...password,
                  newPassword: e.target.value,
                })
              }
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 font-semibold text-white transition hover:opacity-90"
            >
              <Lock size={18} />
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Preferences */}

      <motion.div
        variants={itemVariants}
        className="mt-8 rounded-3xl border bg-white p-8 shadow-sm"
      >
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold">
          <Bell className="text-yellow-500" />
          Preferences
        </h2>

        <div className="space-y-6">

          <div className="flex items-center justify-between rounded-xl border p-5">
            <div>
              <h3 className="font-semibold">
                Notifications
              </h3>

              <p className="text-sm text-gray-500">
                Receive campus updates
              </p>
            </div>

            <button
              onClick={() =>
                setNotifications(!notifications)
              }
              className={`h-7 w-14 rounded-full transition ${notifications
                ? "bg-blue-600"
                : "bg-gray-400"
                }`}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border p-5">
            <div className="flex items-center gap-3">
              <Moon className="text-indigo-600" />

              <div>
                <h3 className="font-semibold">
                  Dark Mode
                </h3>

                <p className="text-sm text-gray-500">
                  Toggle application theme
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`h-7 w-14 rounded-full transition ${darkMode
                ? "bg-purple-600"
                : "bg-gray-400"
                }`}
            />
          </div>

        </div>
      </motion.div>

      {/* Account Actions */}

      <motion.div
        variants={itemVariants}
        className="mt-8 rounded-3xl border border-red-200 bg-red-50 p-8 shadow-sm"
      >
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-red-600">
          <ShieldCheck />
          Account Actions
        </h2>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={logoutAccount}
            className="flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-black"
          >
            <LogOut size={18} />
            Logout
          </button>

          <button
            onClick={() =>
              toast.info(
                "Delete Account API Coming Soon"
              )
            }
            className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            <Trash2 size={18} />
            Delete Account
          </button>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default Settings;