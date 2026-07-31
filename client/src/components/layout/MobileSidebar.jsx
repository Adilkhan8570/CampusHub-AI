import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout as logoutAction } from "../../redux/slices/authSlice";
import { logoutApi } from "../../api/authApi";

import toast from "react-hot-toast";

import {
  FaHome,
  FaBook,
  FaUpload,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaUniversity,
  FaBell,
  FaBookmark,
} from "react-icons/fa";

import { X } from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: <FaHome />,
    path: "/dashboard",
  },
  {
    title: "Notes",
    icon: <FaBook />,
    path: "/notes",
  },
  {
    title: "Upload Note",
    icon: <FaUpload />,
    path: "/notes/upload",
  },
  {
    title: "Bookmarks",
    icon: <FaBookmark />,
    path: "/bookmarks",
  },
  {
    title: "Notifications",
    icon: <FaBell />,
    path: "/notifications",
  },
  {
    title: "Profile",
    icon: <FaUser />,
    path: "/profile",
  },
  {
    title: "Settings",
    icon: <FaCog />,
    path: "/settings",
  },
];

const MobileSidebar = ({ open, setOpen }) => {
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(logoutAction());

      toast.success("Logged out successfully");

      navigate("/login");

      setOpen(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 overflow-y-auto bg-[#0B1F3A] shadow-2xl transition-transform duration-300 lg:hidden ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#173B68] p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F4CDB] to-[#14B8A6] text-white">

              <FaUniversity size={20} />

            </div>

            <div>

              <h2 className="text-lg font-bold text-white">
                CampusHub AI
              </h2>

              <p className="text-xs text-cyan-300">
                Student Portal
              </p>

            </div>

          </div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-xl p-2 text-white hover:bg-white/10"
          >
            <X size={22} />
          </button>

        </div>
                {/* User Card */}
        <div className="m-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F4CDB] via-[#245BFF] to-[#14B8A6] p-5 text-white shadow-2xl">
          <img
            src={
              user?.avatarUrl ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt={user?.name}
            className="mb-3 h-16 w-16 rounded-full border-4 border-[#FBBF24] object-cover"
          />

          <h2 className="text-lg font-semibold">
            Welcome 👋
          </h2>

          <p className="text-sm text-blue-50">
            {user?.name || "Student"}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 pb-6">

          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300/70">
            MENU
          </p>

          <div className="space-y-2">

            {menuItems.map((item) => (

              <NavLink
                key={item.title}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#0F4CDB] to-[#14B8A6] text-white shadow-lg"
                      : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                  }`
                }
              >
                <span className="text-lg">
                  {item.icon}
                </span>

                <span>{item.title}</span>

              </NavLink>

            ))}
                      </div>
        </div>

        {/* Logout */}
        <div className="border-t border-[#173B68] bg-[#08172E] p-5">
          <button
            onClick={handleLogout}
            className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              border
              border-red-500/30
              px-4
              py-3
              font-medium
              text-red-300
              transition-all
              duration-300
              hover:bg-red-500/15
              hover:border-red-400
            "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default MobileSidebar;