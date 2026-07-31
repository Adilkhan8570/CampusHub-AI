import {
  FaSearch,
  FaFilter,
} from "react-icons/fa";

const departments = [
  "",
  "CSE",
  "IT",
  "ECE",
  "ME",
  "CE",
];

const semesters = [
  "",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
];

const subjects = [
  "",
  "DBMS",
  "OS",
  "CN",
  "Java",
  "Python",
  "React",
];

const NotesFilters = ({
  search,
  setSearch,
  department,
  setDepartment,
  semester,
  setSemester,
  subject,
  setSubject,
}) => {
  return (
    <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg">

      <div className="mb-5 flex items-center gap-3">

        <FaFilter className="text-blue-600" />

        <h2 className="text-xl font-bold">
          Filters
        </h2>

      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <div className="relative">

          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Notes..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500"
          />

        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
        >
          {departments.map((dep) => (
            <option key={dep} value={dep}>
              {dep || "All Departments"}
            </option>
          ))}
        </select>

        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
        >
          {semesters.map((sem) => (
            <option key={sem} value={sem}>
              {sem ? `Semester ${sem}` : "All Semesters"}
            </option>
          ))}
        </select>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="rounded-xl border border-gray-200 p-3 outline-none focus:border-blue-500"
        >
          {subjects.map((sub) => (
            <option key={sub} value={sub}>
              {sub || "All Subjects"}
            </option>
          ))}
        </select>

      </div>

    </div>
  );
};

export default NotesFilters;