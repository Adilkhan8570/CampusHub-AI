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

const Sidebar = () => {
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

    }

  };

  return (
    <aside
    className="
fixed
left-0
top-0
z-50
hidden
lg:flex
h-screen

w-64

flex-col
overflow-hidden

border-r
border-white/10

bg-[#0B1F3A]

backdrop-blur-2xl

shadow-[0_0_40px_rgba(15,76,219,.18)]

transition-all
duration-300
"  
    >
      {/* Logo */}
       <div className="relative border-b border-[#173B68] px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0F4CDB]
to-[#14B8A6]/20 text-white shadow-[0_0_25px_rgba(15,76,219,.35)]">
            <FaUniversity size={24} />
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl -z-10 animate-pulse"></div>
          </div>

          <div>
<h1 className=" text-lg font-extrabold tracking-wide text-white">
              CampusHub AI
            </h1>

            <p className="text-sm text-[#5EEAD4] ">
              Student Portal
            </p>
          </div>
        </div>
      </div>
      

      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        {/* User Card */}
         {/* User Card */}

<div
  className="relative overflow-hidden m-4 rounded-3xl bg-gradient-to-br from-[#0F4CDB] via-[#245BFF] to-[#14B8A6] p-4 text-white shadow-2xl"
>
  <img
    src={
      user?.avatarUrl ||
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    }
    alt={user?.name}
    className="mb-3 h-12 w-12 rounded-full border-4 border-[#FBBF24] object-cover"
  />

  <h2 className=" text-base font-semibold">
    Welcome 👋
  </h2>

  <p className="text-sm text-blue-50">
    Explore your Campus Dashboard
  </p>

  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl"></div>

  <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl"></div>
</div>

        {/* Navigation */}
        <div className="px-4 pb-6">
<p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300/70">
            MENU
          </p>

          <div className="space-y-2 pb-8">
            {menuItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.path}
                className={({ isActive }) =>
  `group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
    isActive
      ? "bg-gradient-to-r from-[#0F4CDB] to-[#14B8A6] text-white shadow-[0_0_25px_rgba(20,184,166,.35)] ring-1 ring-[#5EEAD4]/40"
      : "text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300 hover:translate-x-1 hover:shadow-lg"
  }`
}
              >
                <span className="text-base transition-transform group-hover:scale-110">
                  {item.icon}
                </span>

                <span className="truncate">
  {item.title}
</span>
              </NavLink>
            ))}

          </div>
        </div>

        {/* Logout */}
        <div
          className="
bg-[#08172E]
border-t
border-[#173B68]
p-4
"
        >
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-2xl border border-red-500/30 px-4 py-3 font-medium text-red-300 transition hover:bg-red-500/15
hover:border-red-400
hover:shadow-lg dark:border-slate-600 dark:text-red-400 dark:hover:bg-red-900/20"
          >
            <FaSignOutAlt />

            Logout
          </button>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;