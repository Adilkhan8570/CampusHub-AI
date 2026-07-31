import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";

import {
  Camera,
  Save,
  Phone,
} from "lucide-react";

import { setUser } from "../redux/slices/authSlice.js";

const Profile = () => {
  const dispatch = useDispatch();

  const reduxUser = useSelector((state) => state.auth.user);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const [stats, setStats] = useState({
    notes: 0,
    events: 0,
    placements: 0,
    completion: 0,
  });

  const [user, setLocalUser] = useState(reduxUser);

  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "",
    semester: "",
    rollNumber: "",

    about: "",

    skills: "",

    github: "",
    linkedin: "",
    portfolio: "",
  });

  /* ==========================================
              Load Profile
  ========================================== */

  const loadProfile = async () => {
    try {
      const res = await axios.get(
        "/api/users/me",
        {
          withCredentials: true,
        }
      );

      const profile = res.data.data;

      setLocalUser(profile);

      dispatch(setUser(profile));

      setStats({
        notes: profile.notesCount || 0,
        events: profile.eventsCount || 0,
        placements:
          profile.placementsCount || 0,
        completion:
          profile.profileCompletion || 0,
      });

      setFormData({
        name: profile.name || "",

        phone: profile.phone || "",

        department:
          profile.department || "",

        semester:
          profile.semester || "",

        rollNumber:
          profile.rollNumber || "",

        about: profile.about || "",

        skills:
          profile.skills?.join(", ") || "",

        github:
          profile.socialLinks?.github || "",

        linkedin:
          profile.socialLinks?.linkedin || "",

        portfolio:
          profile.socialLinks?.portfolio || "",
      });
    } catch (error) {
      toast.error("Unable to load profile");
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);
    /* ==========================================
            Input Change
  ========================================== */

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* ==========================================
            Select Avatar
  ========================================== */
const handleImageChange = (e) => {
  console.log("File Input Changed");
  console.log(e.target.files);

  const file = e.target.files[0];

  if (!file) {
    console.log("No file selected from input");
    return;
  }

  console.log("Selected File:", file);

  setSelectedFile(file);
  setPreview(URL.createObjectURL(file));
};

  /* ==========================================
            Upload Avatar
  ========================================== */

  const uploadAvatar = async () => {
  console.log("========== Upload Started ==========");
  console.log("Button clicked");
  console.log("Selected File:", selectedFile);

  if (!selectedFile) {
    console.log("No file selected");
    return toast.info("Select an image first");
  }

  try {
    setUploading(true);

    const data = new FormData();
    data.append("avatar", selectedFile);

    console.log("Sending request...");

    const res = await axios.post(
      "/api/users/upload-avatar",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      }
    );

    console.log("Response:", res.data);

    dispatch(setUser(res.data.data));
    setLocalUser(res.data.data);

    setFormData({
      name: res.data.data.name || "",
      phone: res.data.data.phone || "",
      department: res.data.data.department || "",
      semester: res.data.data.semester || "",
      rollNumber: res.data.data.rollNumber || "",
      about: res.data.data.about || "",
      skills: res.data.data.skills?.join(", ") || "",
      github: res.data.data.socialLinks?.github || "",
      linkedin: res.data.data.socialLinks?.linkedin || "",
      portfolio: res.data.data.socialLinks?.portfolio || "",
    });

    setPreview(null);
    setSelectedFile(null);

    toast.success("Profile picture updated");
  } catch (error) {
    console.log("Upload Error:", error);
    console.log("Response:", error.response);

    toast.error(
      error?.response?.data?.message || "Upload failed"
    );
  } finally {
    setUploading(false);
  }
};

  /* ==========================================
            Save Profile
  ========================================== */

  const saveProfile = async () => {
    try {
      setLoading(true);

      const payload = {
        ...formData,

        skills: formData.skills
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

    const res = await axios.put(
  "/api/users/update",
  payload,
  {
    withCredentials: true,
  }
);

      dispatch(setUser(res.data.data));

      setLocalUser(res.data.data);

      setStats((prev) => ({
        ...prev,
        completion:
          res.data.data.profileCompletion,
      }));
      await loadProfile();

      setEditMode(false);

      toast.success("Profile Updated");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Update failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">

      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl"></div>

      <div className="absolute top-1/2 -right-44 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-5xl font-bold text-white">
          My Profile
        </h1>

        <p className="mt-2 text-gray-300">
          Manage your profile information
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl overflow-hidden">

          <div className="grid lg:grid-cols-3">

            {/* LEFT PANEL */}

            <div className="border-r border-white/10 p-10 flex flex-col items-center">

              <div className="relative">

                <img
                  src={
                    preview
                      ? preview
                      : user?.avatarUrl ||
                        "https://ui-avatars.com/api/?name=CampusHub"
                  }
                  alt=""
                  className="w-44 h-44 rounded-full object-cover border-4 border-indigo-500"
                />

                <label
                  htmlFor="avatar"
                  className="absolute bottom-2 right-2 bg-indigo-600 p-3 rounded-full cursor-pointer"
                >
                  <Camera size={20} color="white" />
                </label>

                <input
                  id="avatar"
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>

              <button
                onClick={uploadAvatar}
                disabled={uploading}
                className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-white font-semibold"
              >
                {uploading
                  ? "Uploading..."
                  : "Upload Avatar"}
              </button>

              <h2 className="mt-8 text-3xl font-bold text-white">
                {user?.name}
              </h2>

              <p className="text-gray-300">
                {user?.email}
              </p>
              </div>
                          {/* RIGHT PANEL */}

            <div className="lg:col-span-2 p-10">

              <h2 className="text-3xl font-bold text-white mb-8">
                Personal Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                {/* Name */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <label className="text-gray-400">
                    Full Name
                  </label>

                  {editMode ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none"
                    />
                  ) : (
                    <h3 className="mt-3 text-xl text-white font-semibold">
                      {user?.name}
                    </h3>
                  )}
                </div>

                {/* Phone */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <label className="text-gray-400">
                    Phone
                  </label>

                  {editMode ? (
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none"
                    />
                  ) : (
                    <h3 className="mt-3 text-xl text-white">
                      {user?.phone || "Not Added"}
                    </h3>
                  )}
                </div>

                {/* Department */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <label className="text-gray-400">
                    Department
                  </label>

                  {editMode ? (
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none"
                    />
                  ) : (
                    <h3 className="mt-3 text-xl text-white">
                      {user?.department || "Not Added"}
                    </h3>
                  )}
                </div>

                {/* Semester */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <label className="text-gray-400">
                    Semester
                  </label>

                  {editMode ? (
                    <input
                      type="number"
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none"
                    />
                  ) : (
                    <h3 className="mt-3 text-xl text-white">
                      {user?.semester || "--"}
                    </h3>
                  )}
                </div>

                {/* Roll Number */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:col-span-2">
                  <label className="text-gray-400">
                    Roll Number
                  </label>

                  {editMode ? (
                    <input
                      type="text"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      className="mt-3 w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none"
                    />
                  ) : (
                    <h3 className="mt-3 text-xl text-white">
                      {user?.rollNumber || "Not Added"}
                    </h3>
                  )}
                </div>

              </div>

              {/* SOCIAL LINKS */}

              <div className="mt-12">

                <h2 className="text-3xl font-bold text-white mb-6">
                  Social Links
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    disabled={!editMode}
                    placeholder="GitHub URL"
                    className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none disabled:opacity-70"
                  />

                  <input
                    type="text"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    disabled={!editMode}
                    placeholder="LinkedIn URL"
                    className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none disabled:opacity-70"
                  />

                  <input
                    type="text"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                    disabled={!editMode}
                    placeholder="Portfolio URL"
                    className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none disabled:opacity-70"
                  />

                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    disabled={!editMode}
                    placeholder="React, Node, MongoDB"
                    className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-white outline-none disabled:opacity-70"
                  />

                </div>

              </div>

              {/* ABOUT */}

              <div className="mt-12">

                <h2 className="text-3xl font-bold text-white mb-6">
                  About Me
                </h2>

                <textarea
                  rows={6}
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  disabled={!editMode}
                  className="w-full rounded-2xl bg-white/10 border border-white/10 px-5 py-4 text-white outline-none disabled:opacity-70"
                  placeholder="Write something about yourself..."
                />
              </div>
                            {/* Dashboard Stats */}

              <div className="mt-12">

                <h2 className="mb-6 text-3xl font-bold text-white">
                  Dashboard Overview
                </h2>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                  <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-6">
                    <p className="text-indigo-100">
                      Notes
                    </p>

                    <h2 className="mt-3 text-5xl font-bold text-white">
                      {stats.notes}
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 p-6">
                    <p className="text-green-100">
                      Projects
                    </p>

                    <h2 className="mt-3 text-5xl font-bold text-white">
                      {user?.projects?.length || 0}
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 p-6">
                    <p className="text-pink-100">
                      Skills
                    </p>

                    <h2 className="mt-3 text-5xl font-bold text-white">
                      {user?.skills?.length || 0}
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 p-6">
                    <p className="text-purple-100">
                      Profile
                    </p>

                    <h2 className="mt-3 text-5xl font-bold text-white">
                      {stats.completion}%
                    </h2>
                  </div>

                </div>

              </div>

              {/* Save Button */}

              <div className="mt-12 flex gap-5">

                <button
                  onClick={() => setEditMode(!editMode)}
                  className="rounded-xl bg-slate-700 px-8 py-4 font-semibold text-white hover:bg-slate-600"
                >
                  {editMode ? "Cancel" : "Edit Profile"}
                </button>

                {editMode && (
                  <button
                    onClick={saveProfile}
                    disabled={loading}
                    className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-4 font-semibold text-white hover:opacity-90"
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;