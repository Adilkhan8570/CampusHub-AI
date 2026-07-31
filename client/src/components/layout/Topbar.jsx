import toast from "react-hot-toast";
import { Menu } from "lucide-react";
import {
  FaBell,
  FaMoon,
  FaSearch,
  FaTimes,
} from "react-icons/fa";
import {
  FaCheckCircle,
} from "react-icons/fa";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useSelector,
} from "react-redux";

import {
  Link,
} from "react-router-dom";

import {
  getNotesApi,
} from "../../api/noteApi.js";



const Topbar = ({ setSidebarOpen }) => {
const { user } = useSelector((state) => state.auth);
  const firstName = (user?.name || "Student").split(" ")[0];
  const showDemoNotification = () => {

    toast.custom((t) => (

      <div
        className={`

${t.visible
            ?

            "animate-enter"

            :

            "animate-leave"

          }

pointer-events-auto

flex

w-[360px]

items-center

gap-4

rounded-2xl

bg-gradient-to-r

from-[#0F4CDB]
to-[#14B8A6]

p-5

text-white

shadow-2xl

`}
      >

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FBBF24]/20">

          <FaCheckCircle size={22} />

        </div>

        <div>

          <h2 className="font-bold">

            New Notification

          </h2>

          <p className="text-sm text-white/90">

            Someone liked your uploaded note ❤️

          </p>

        </div>

      </div>

    ));

  };
  const [search, setSearch] = useState("");

  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(false);

  const [showDropdown, setShowDropdown] =
    useState(false);

  const searchRef = useRef(null);
  const [selectedIndex, setSelectedIndex] =
    useState(-1);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {

    const timer = setTimeout(async () => {

      if (!search.trim()) {

        setResults([]);

        return;
      }

      try {

        setLoading(true);

        const res = await getNotesApi({

          search,

          limit: 6,

        });

        setResults(res.data.data.notes);

        setShowDropdown(true);

      }

      catch (err) {

        console.log(err);

      }

      finally {

        setLoading(false);

      }

    }, 400);

    return () => clearTimeout(timer);

  }, [search]);

  useEffect(() => {

    const close = (e) => {

      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {

        setShowDropdown(false);

      }

    };

    document.addEventListener(
      "mousedown",
      close
    );

    return () =>

      document.removeEventListener(
        "mousedown",
        close
      );

  }, []);

  useEffect(() => {

    setSelectedIndex(-1);

  }, [results]);
  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");

      localStorage.setItem("theme", "dark");

    } else {

      document.documentElement.classList.remove("dark");

      localStorage.setItem("theme", "light");

    }

  }, [darkMode]);
  return (
      <header
      
  className="
sticky
top-0
z-40

flex
items-center
justify-between

h-24

px-5
sm:px-6
lg:px-8

border-b
border-white/10

bg-gradient-to-r
from-[#07172D]
via-[#0B2447]
to-[#102D5E]

backdrop-blur-3xl

shadow-[0_15px_45px_rgba(0,0,0,.35)]

transition-all
duration-500
"
>

      {/* Left */}
       <div className="flex items-center">
        <button
  onClick={() => setSidebarOpen(true)}
  className="
    mr-3
    flex
    h-11
    w-11
    items-center
    justify-center
    rounded-xl
    bg-white/10
    text-white
    transition
    hover:bg-white/20
    lg:hidden
  "
>
  <Menu size={24} />
</button>
        <div>

          <div>

            <h1 className="flex items-center gap-3 text-2xl
sm:text-3xl
xl:text-4xl font-black">

              <span className="animate-wave text-2xl
xl:text-3xl">
                👋
              </span>

               <span
  className="
  text-slate-100
  font-black
  drop-shadow-lg
  "
>
  Hey,
</span>

              <span
                className="
      bg-gradient-to-r
      from-[#0F4CDB]
      via-[#2563EB]
      to-[#14B8A6]
      bg-clip-text
      text-transparent
      "
              >
                {firstName}!
              </span>

            </h1>

          </div>
        </div>
      </div>

      {/* Center */}
 <div
className="
hidden
md:flex

flex-1

mx-4
lg:mx-8

min-w-0
"
>

<div
ref={searchRef}
className="
relative
group
search-glow

flex-1

w-full

max-w-3xl

mx-auto

min-w-0
"
>
</div>
        <div
          ref={searchRef}
          className="relative group search-glow"
        >
          <FaSearch
            className="
absolute
left-5
top-1/2
-translate-y-1/2
text-[#0F4CDB]
text-lg
transition-all
duration-500
group-hover:scale-125
group-hover:text-[#14B8A6]
"
          />

          <input
            type="text"
            placeholder="Search notes..."
            autoComplete="off"
            value={search}
            onChange={(e) => {

              setSearch(e.target.value);
              setShowDropdown(true);

            }}

            onKeyDown={(e) => {

              if (e.key === "ArrowDown") {

                e.preventDefault();

                setSelectedIndex((prev) =>
                  prev < results.length - 1
                    ? prev + 1
                    : prev
                );

              }

              if (e.key === "ArrowUp") {

                e.preventDefault();

                setSelectedIndex((prev) =>
                  prev > 0
                    ? prev - 1
                    : 0
                );

              }

              if (
                e.key === "Escape"
              ) {

                setShowDropdown(false);

              }

              if (
                e.key === "Enter" &&
                selectedIndex >= 0
              ) {

                setShowDropdown(false);

                setSearch("");

                window.location.href =
                  `/notes/${results[selectedIndex]._id}`;
              }

            }}

            className="
w-full
max-w-full

rounded-2xl
border
border-[#DCEBFF]

bg-white/95
dark:bg-slate-900/70

backdrop-blur-xl

py-3
lg:py-4

pl-14
pr-14

text-slate-800
dark:text-white

placeholder:text-slate-400

shadow-[0_0_35px_rgba(59,130,246,.08)]

transition-all
duration-500

focus:outline-none
focus:border-[#0F4CDB]
focus:shadow-[0_0_30px_rgba(15,76,219,.18)]
"
          />

          {search.length > 0 && (
            <button
              onClick={() => {
                setSearch("");
                setResults([]);
                setShowDropdown(false);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
            >
              <FaTimes />
            </button>
          )}

          {showDropdown && (
            <div className="absolute left-0 right-0 top-[58px] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">

              {/* Loading */}

              {loading && (
                <div className="p-5 text-center text-slate-500">
                  Searching...
                </div>
              )}

              {/* No Result */}

              {!loading &&
                search &&
                results.length === 0 && (
                  <div className="p-5 text-center text-slate-500">
                    No notes found
                  </div>
                )}

              {/* Results */}

              {!loading &&
                results.map((note, index) => (
                  <Link
                    key={note._id}
                    to={`/notes/${note._id}`}
                    onClick={() => {
                      setShowDropdown(false);
                      setSearch("");
                    }}
                    className={`block border-b border-slate-100 px-5 py-4 transition-all duration-200
${selectedIndex === index

                        ?

                        "bg-[#EDF5FF] dark:bg-slate-800"

                        :

                        "hover:bg-[#F4F9FF]"

                      }`}
                  >
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {note.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {note.subject}
                    </p>

                    <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                      <span>{note.department}</span>

                      <span>Semester {note.semester}</span>
                    </div>
                  </Link>
                ))}

            </div>
          )}
        </div>
      </div>

      {/* Right */}
      <div
        className="
flex
items-center

gap-2
sm:gap-3
lg:gap-4

shrink-0
"
      >
        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="
flex
items-center
justify-center

h-10
w-10

lg:h-12
lg:w-12

rounded-2xl
bg-slate-100
dark:bg-slate-800

transition-all
duration-300

hover:bg-[#0F4CDB]
hover:text-white
"
        >

          {darkMode ? <FaMoon /> : <FaMoon />}

        </button>

        {/* Notifications */}
        <button

          onClick={showDemoNotification}
          className="
relative

flex
items-center
justify-center

h-10
w-10

lg:h-12
lg:w-12

rounded-2xl

bg-slate-100
dark:bg-slate-800

transition-all
duration-300

hover:bg-[#0F4CDB]
hover:text-white
"
        >

          <FaBell />

          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />

        </button>

        {/* User */}
        <div
className="
flex
items-center

gap-2
lg:gap-3

rounded-2xl

bg-slate-100

px-2
lg:px-3

py-2

dark:bg-slate-800
"
>

          <img
            src={
              user?.avatarUrl ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt={user?.name}
            className="h-10
w-10

lg:h-11
lg:w-11 rounded-full border-2 border-[#14B8A6] object-cover"
          />

          <div
className="
hidden
lg:flex
flex-col
"
>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {user?.name || "Student"}
            </h3>

            <p className="text-xs text-slate-500 capitalize">
              {user?.role || "Student"}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
};

export default Topbar;