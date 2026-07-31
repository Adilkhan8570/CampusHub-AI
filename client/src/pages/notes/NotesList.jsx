import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getNotesApi } from "../../api/noteApi";

import Spinner from "../../components/common/Spinner";

import NotesHeader from "../../components/notes/NotesHeader";
import NotesFilters from "../../components/notes/NotesFilters";
import NotesGrid from "../../components/notes/NotesGrid";
import EmptyNotes from "../../components/notes/EmptyNotes";

const NotesList = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: [
      "notes",
      search,
      department,
      semester,
      subject,
      page,
    ],
    queryFn: () =>
      getNotesApi({
        search,
        department,
        semester,
        subject,
        page,
        limit: 9,
      }),
    keepPreviousData: true,
  });

  if (isLoading) {
    return <Spinner />;
  }

  const notes = data?.data?.data?.notes || [];
  const pagination = data?.data?.data?.pagination;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      <NotesHeader />

      <NotesFilters
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        semester={semester}
        setSemester={setSemester}
        subject={subject}
        setSubject={setSubject}
      />

      {notes.length === 0 ? (
        <EmptyNotes />
      ) : (
        <NotesGrid notes={notes} />
      )}

      {pagination?.pages > 1 && (
        <div className="mt-10 flex justify-center gap-2">

          {Array.from(
            { length: pagination.pages },
            (_, i) => i + 1
          ).map((number) => (
            <button
              key={number}
              onClick={() => setPage(number)}
              className={`h-11 w-11 rounded-xl font-semibold transition ${
                page === number
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-blue-100"
              }`}
            >
              {number}
            </button>
          ))}

        </div>
      )}

    </div>
  );
};

export default NotesList;