import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

const NotesHeader = () => {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
          Notes Library
        </h1>

        <p className="mt-2 text-slate-500">
          Browse and manage your study materials
        </p>

      </div>

      <Link
        to="/notes/upload"
        className="flex items-center gap-3 rounded-2xl bg-blue-600 px-6 py-3 text-white shadow-lg transition hover:scale-105 hover:bg-blue-700"
      >
        <FaPlus />

        Upload Note
      </Link>

    </div>
  );
};

export default NotesHeader;