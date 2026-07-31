import {
  FaFilePdf,
  FaDownload,
  FaHeart,
  FaBookmark,
  FaEye,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import {
  toggleLikeApi,
  toggleBookmarkApi,
  downloadNoteApi,
} from "../../api/noteApi";

const NoteCard = ({ note }) => {
  const handleDownload = async () => {
    try {
      const res = await downloadNoteApi(note._id);

      const url = window.URL.createObjectURL(
        new Blob([res.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.download = note.originalFileName || note.title;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLike = async () => {
    try {
      await toggleLikeApi(note._id);
    } catch (err) {
      console.log(err);
    }
  };

  const handleBookmark = async () => {
    try {
      await toggleBookmarkApi(note._id);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900 shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2 overflow-hidden">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">

        <div className="flex justify-between">

          <div className="flex items-center gap-4">

            <div className="rounded-2xl bg-white/20 p-4">

              <FaFilePdf
                size={34}
                className="text-white"
              />

            </div>

            <div>

              <h2 className="text-xl font-bold text-white">
                {note.title}
              </h2>

              <p className="text-blue-100">
                {note.subject}
              </p>

            </div>

          </div>

          <span className="rounded-full bg-white/20 px-3 py-1 text-sm text-white">
            Sem {note.semester}
          </span>

        </div>

      </div>

      {/* Body */}

      <div className="p-6">

        <div className="flex flex-wrap gap-2">

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
            {note.department}
          </span>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
            {note.fileType}
          </span>

        </div>

        <p className="mt-5 text-sm text-gray-500">
          Uploaded By
        </p>

        <h3 className="font-semibold">
          {note.uploadedBy?.name || "Unknown"}
        </h3>

        <div className="mt-6 flex items-center justify-between">

          <div className="flex gap-5">

            <button
              onClick={handleLike}
              className="text-red-500 hover:scale-110 transition"
            >
              <FaHeart size={20} />
            </button>

            <button
              onClick={handleBookmark}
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
            onClick={handleDownload}
            className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
          >
            <FaDownload />
          </button>

        </div>

      </div>

    </div>
  );
};

export default NoteCard;