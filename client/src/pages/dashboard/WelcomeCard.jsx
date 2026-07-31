import { HiSparkles } from "react-icons/hi2";

const WelcomeCard = ({ user }) => {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-3xl

      bg-gradient-to-r
      from-blue-600
      via-indigo-600
      to-purple-600

      p-5
      sm:p-6
      lg:p-8

      shadow-2xl
      transition-all
      duration-500
      hover:scale-[1.01]
      hover:shadow-blue-500/20
    "
    >
      {/* Background Decorations */}
      <div className="absolute -right-10 -top-10 h-28 w-28 lg:h-40 lg:w-40 rounded-full bg-white/10 blur-2xl"></div>

      <div className="absolute -bottom-16 -left-10 h-32 w-32 lg:h-44 lg:w-44 rounded-full bg-white/10 blur-2xl"></div>

      <div
        className="
        relative
        z-10

        flex
        flex-col
        lg:flex-row

        items-start
        lg:items-center

        justify-between

        gap-6
        lg:gap-10
      "
      >
        {/* Left Content */}

        <div className="flex-1">
          <div className="flex items-center gap-2 text-yellow-300">
            <HiSparkles className="text-2xl lg:text-3xl" />

            <span className="font-semibold text-base lg:text-lg">
              {greeting}
            </span>
          </div>

          <h1
            className="
            mt-4

            text-2xl
            sm:text-3xl
            lg:text-4xl
            xl:text-5xl

            font-extrabold
            text-white
            leading-tight
          "
          >
            {user?.name?.split(" ")[0] || "Student"} 👋
          </h1>

          <p
            className="
            mt-4

            max-w-2xl

            text-sm
            sm:text-base
            lg:text-lg

            leading-6
            lg:leading-8

            text-blue-100
          "
          >
            Welcome to{" "}
            <span className="font-semibold text-white">
              CampusHub AI
            </span>
            . Manage your notes, organize study material,
            collaborate with classmates, and stay connected
            with your campus anytime.
          </p>

          {/* User Info */}

          <div className="mt-6 flex flex-wrap gap-3">
                        <span
              className="
              rounded-full
              bg-white/20
              px-3
              lg:px-4
              py-2
              text-xs
              lg:text-sm
              font-medium
              text-white
              backdrop-blur
              "
            >
              🎓 {user?.department || "No Department"}
            </span>

            <span
              className="
              hidden
              md:block

              rounded-full
              bg-white/20

              px-4
              py-2

              text-sm
              font-medium

              text-white
              backdrop-blur
              "
            >
              👤 {user?.role || "Student"}
            </span>
          </div>

          {/* Quote */}

          <p
            className="
            mt-6
            hidden
            md:block

            text-sm
            italic
            text-blue-100
            "
          >
            🚀 Keep learning. Keep growing. Every note brings you one
            step closer to success.
          </p>
        </div>

        {/* Profile Image */}

        <div
          className="
          flex
          items-center
          justify-center
          lg:justify-end
          shrink-0
          "
        >
          <img
            src={
              user?.avatarUrl ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt={user?.name || "Profile"}
            className="
            h-24
            w-24

            sm:h-28
            sm:w-28

            lg:h-32
            lg:w-32

            xl:h-36
            xl:w-36

            rounded-full
            border-4
            border-white

            object-cover

            shadow-2xl

            transition-all
            duration-500

            hover:scale-110
            "
          />
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;