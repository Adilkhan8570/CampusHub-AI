import { FaBookOpen } from "react-icons/fa";
import { Link } from "react-router-dom";

const EmptyNotes = () => {
  return (
    <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">

      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
        <FaBookOpen className="text-4xl text-blue-600" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-gray-800">
        No Notes Found
      </h2>

      <p className="mt-3 max-w-md text-gray-500">
        We couldn't find any notes matching your search or filters.
        Try changing the filters or upload a new note.
      </p>

      <Link
        to="/notes/upload"
        className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Upload Your First Note
      </Link>

    </div>
  );
};

export default EmptyNotes;