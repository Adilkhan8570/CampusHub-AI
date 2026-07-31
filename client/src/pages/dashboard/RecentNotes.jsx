import {
  FaFilePdf,
  FaDownload,
  FaHeart,
  FaBookmark,
} from "react-icons/fa";

import {
  downloadNoteApi,
  toggleLikeApi,
  toggleBookmarkApi,
} from "../../api/noteApi";

import { Link } from "react-router-dom";
import Spinner from "../../components/common/Spinner.jsx";

const RecentNotes = ({ notes, loading }) => {
  const handleDownload = async (id, title) => {
    try {
      const response = await downloadNoteApi(id);

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", `${title}.pdf`);

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

    } catch (error) {

      console.error(error);

      alert("Unable to download note.");

    }
  };

  const handleLike = async (id) => {
    try {

      await toggleLikeApi(id);

      alert("Note Liked ❤️");

    } catch (error) {

      console.error(error);

    }
  };

  const handleBookmark = async (id) => {
    try {

      await toggleBookmarkApi(id);

      alert("Bookmark Added ⭐");

    } catch (error) {

      console.error(error);

    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (!notes || notes.length === 0) {
    return (
      <div
        className="
        mt-8
        lg:mt-10

        rounded-3xl

        bg-white
        dark:bg-gray-900

        p-8
        lg:p-10

        text-center

        shadow-lg
        "
      >
        <h2
          className="
          text-2xl
          font-bold
          text-gray-900
          dark:text-white
          "
        >
          No Notes Yet 📚
        </h2>

        <p
          className="
          mt-3
          text-gray-500
          dark:text-gray-400
          "
        >
          Upload your first study note.
        </p>

        <Link
          to="/notes/upload"
          className="
          mt-6
          inline-block

          rounded-xl

          bg-blue-600

          px-6
          py-3

          text-white

          transition

          hover:bg-blue-700
          "
        >
          Upload Note
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 lg:mt-10">

      <div
        className="
        mb-6

        flex
        flex-col
        gap-4

        sm:flex-row
        sm:items-center
        sm:justify-between
        "
      >

        <h2
          className="
          text-2xl
          lg:text-3xl

          font-bold

          text-gray-900
          dark:text-white
          "
        >
          Recent Notes
        </h2>

        <Link
          to="/notes"
          className="
          w-full
          sm:w-auto

          rounded-xl

          bg-blue-600

          px-5
          py-2

          text-center
          text-white

          transition

          hover:bg-blue-700
          "
        >
          View All
        </Link>

      </div>

      <div
        className="
        grid

        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3

        gap-5
        lg:gap-6
        "
      >
               {notes.map((note) => (

          <div
            key={note._id}
            className="
            relative
            overflow-hidden

            rounded-3xl

            bg-white
            dark:bg-gray-900

            p-5
            lg:p-6

            shadow-lg

            transition-all
            duration-300

            hover:-translate-y-2
            hover:shadow-2xl
            "
          >

            {/* Background Glow */}
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-400/10 blur-3xl"></div>

            <div className="flex items-start justify-between gap-4">

              <div className="flex items-center gap-3">

                <div
                  className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center

                  rounded-2xl

                  bg-red-100
                  text-red-600
                  "
                >
                  <FaFilePdf className="text-2xl lg:text-3xl" />
                </div>

                <div>

                  <h3
                    className="
                    text-base
                    lg:text-lg

                    font-bold

                    text-gray-900
                    dark:text-white
                    "
                  >
                    {note.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {note.subject || "General"}
                  </p>

                </div>

              </div>

              <span
                className="
                shrink-0

                rounded-full

                bg-blue-100

                px-3
                py-1

                text-xs
                font-semibold

                text-blue-700
                "
              >
                Sem {note.semester || "-"}
              </span>

            </div>

            <div className="mt-5 flex flex-wrap gap-2">

              <span
                className="
                rounded-full

                bg-gray-100
                dark:bg-gray-800

                px-3
                py-1

                text-sm

                dark:text-gray-300
                "
              >
                {note.fileType || "PDF"}
              </span>

              {note.department && (

                <span
                  className="
                  rounded-full

                  bg-green-100

                  px-3
                  py-1

                  text-sm

                  text-green-700
                  "
                >
                  {note.department}
                </span>

              )}

            </div>

            <div className="mt-4 text-sm text-gray-500">

              Uploaded by{" "}

              <span className="font-medium">
                {note.uploadedBy?.name || "Unknown"}
              </span>

            </div>

            <div className="mt-6 flex items-center justify-between">

              <div className="flex gap-5">

                <button
                  onClick={() => handleLike(note._id)}
                  title="Like"
                  className="
                  text-red-500

                  transition-all
                  duration-300

                  hover:scale-110
                  "
                >
                  <FaHeart size={20} />
                </button>

                <button
                  onClick={() => handleBookmark(note._id)}
                  title="Bookmark"
                  className="
                  text-yellow-500

                  transition-all
                  duration-300

                  hover:scale-110
                  "
                >
                  <FaBookmark size={20} />
                </button>

              </div>

              <button
                onClick={() =>
                  handleDownload(
                    note._id,
                    note.title
                  )
                }
                className="
                rounded-xl

                bg-blue-600

                px-4
                py-2

                text-white

                transition-all
                duration-300

                hover:scale-105
                hover:bg-blue-700
                "
              >
                <FaDownload />
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default RecentNotes; 