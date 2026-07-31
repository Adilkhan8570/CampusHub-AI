import {
  FaFilePdf,
  FaDownload,
  FaHeart,
  FaBookmark,
  FaEye,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const NotesGrid = ({
  notes,
  onLike,
  onBookmark,
  onDownload,
}) => {
  return (
    <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">

      {notes.map((note) => (

        <div
          key={note._id}
          className="
          group
          overflow-hidden
          rounded-3xl
          border
          border-gray-200
          bg-white
          dark:bg-gray-900
          dark:border-gray-800
          shadow-lg
          hover:shadow-2xl
          hover:-translate-y-2
          transition-all
          duration-300
        "
        >

          {/* Top */}

          <div className="relative">

            <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">

              <FaFilePdf
                size={55}
                className="text-white group-hover:scale-110 transition"
              />

            </div>

            <span
              className="
              absolute
              top-4
              right-4
              bg-white
              dark:bg-gray-800
              rounded-full
              px-3
              py-1
              text-xs
              font-semibold
            "
            >
              {note.fileType}
            </span>

          </div>

          {/* Body */}

          <div className="p-6">

            <h2 className="font-bold text-xl text-gray-900 dark:text-white line-clamp-2">
              {note.title}
            </h2>

            <p className="mt-2 text-sm text-gray-500 line-clamp-2">
              {note.description || "No description"}
            </p>

            {/* Tags */}

            <div className="mt-5 flex flex-wrap gap-2">

              <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-semibold">
                {note.subject}
              </span>

              <span className="rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold">
                {note.department}
              </span>

              <span className="rounded-full bg-purple-100 text-purple-700 px-3 py-1 text-xs font-semibold">
                Semester {note.semester}
              </span>

            </div>

            {/* Uploaded */}

            <div className="mt-5 flex items-center justify-between">

              <div>

                <p className="text-xs text-gray-400">
                  Uploaded By
                </p>

                <p className="font-semibold dark:text-white">
                  {note.uploadedBy?.name}
                </p>

              </div>

              <div className="text-right">

                <p className="text-xs text-gray-400">
                  Downloads
                </p>

                <p className="font-semibold">
                  {note.downloads}
                </p>

              </div>

            </div>

            {/* Buttons */}

            <div className="mt-6 flex items-center justify-between">

              <div className="flex gap-4">

                <button
                  onClick={() => onLike(note._id)}
                  className="text-red-500 hover:scale-110 transition"
                >
                  <FaHeart size={20} />
                </button>

                <button
                  onClick={() => onBookmark(note._id)}
                  className="text-yellow-500 hover:scale-110 transition"
                >
                  <FaBookmark size={20} />
                </button>

                <Link
                  to={`/notes/${note._id}`}
                  className="text-blue-600 hover:scale-110 transition"
                >
                  <FaEye size={20} />
                </Link>

              </div>

              <button
                onClick={() =>
                  onDownload(note._id, note.title)
                }
                className="
                rounded-xl
                bg-blue-600
                px-4
                py-2
                text-white
                hover:bg-blue-700
                transition
              "
              >
                <FaDownload />
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
};

export default NotesGrid;