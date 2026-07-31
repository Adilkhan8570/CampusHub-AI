import { Link } from "react-router-dom";
import {
  FaUpload,
  FaBook,
  FaUser,
} from "react-icons/fa";

const actions = [
  {
    title: "Upload Notes",
    description: "Share notes with your classmates",
    icon: <FaUpload />,
    color: "from-blue-600 to-indigo-600",
    path: "/notes/upload",
  },
  {
    title: "Browse Notes",
    description: "Explore all uploaded notes",
    icon: <FaBook />,
    color: "from-green-500 to-emerald-600",
    path: "/notes",
  },
  {
    title: "My Profile",
    description: "Manage your profile",
    icon: <FaUser />,
    color: "from-purple-600 to-pink-600",
    path: "/profile",
  },
];

const QuickActions = () => {
  return (
    <div className="mt-8 lg:mt-10">

      <h2
        className="
        mb-5
        text-xl
        sm:text-2xl
        font-bold
        text-slate-800
        dark:text-white
      "
      >
        Quick Actions
      </h2>

      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-3
        gap-5
        lg:gap-6
      "
      >
        {actions.map((item) => (
          <Link
            key={item.title}
            to={item.path}
            className={`
              relative
              overflow-hidden
              rounded-3xl
              bg-gradient-to-r
              ${item.color}
              p-5
              lg:p-7
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-2
              hover:scale-[1.02]
              hover:shadow-2xl
            `}
          >
            {/* Background Glow */}
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 blur-3xl"></div>

            {/* Icon */}
            <div
              className="
              relative
              z-10
              mb-5
              text-4xl
              lg:text-5xl
            "
            >
              {item.icon}
            </div>

            {/* Title */}
            <h3
              className="
              relative
              z-10
              text-xl
              lg:text-2xl
              font-bold
            "
            >
              {item.title}
            </h3>

            {/* Description */}
            <p
              className="
              relative
              z-10
              mt-3
              text-sm
              lg:text-base
              text-white/90
            "
            >
              {item.description}
            </p>

          </Link>
        ))}
      </div>

    </div>
  );
};

export default QuickActions;