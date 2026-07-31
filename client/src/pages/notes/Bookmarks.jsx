import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
  Bookmark,
  Download,
  Heart,
  Search,
  FileText,
  User,
} from "lucide-react";

const Bookmarks = () => {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  /* ==========================================
            Load Bookmarks
  ========================================== */

  const loadBookmarks = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "/api/notes/bookmarks/me",
        {
          withCredentials: true,
        }
      );

      setNotes(res.data.data);
      setFilteredNotes(res.data.data);
    } catch (err) {
      toast.error("Unable to load bookmarks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookmarks();
  }, []);

  /* ==========================================
              Search
  ========================================== */

  useEffect(() => {
    if (!search.trim()) {
      setFilteredNotes(notes);
      return;
    }

    const result = notes.filter(
      (note) =>
        note.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        note.subject
          .toLowerCase()
          .includes(search.toLowerCase())
    );

    setFilteredNotes(result);
  }, [search, notes]);

  /* ==========================================
            Remove Bookmark
  ========================================== */

  const removeBookmark = async (id) => {
    try {
      await axios.post(
        `/api/notes/${id}/bookmark`,
        {},
        {
          withCredentials: true,
        }
      );

      toast.success("Bookmark Removed");

      loadBookmarks();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1020] text-white">
        <div className="mx-auto max-w-7xl px-8 py-10"></div>
        <h1 className="text-4xl font-bold">
          Bookmarked Notes
        </h1>

        <p className="mt-6">
          Loading bookmarks...
        </p>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Heading */}
<div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-[#111827] via-[#141B2D] to-[#0B1020] p-10 shadow-2xl">

  <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-[140px]" />

  <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-cyan-400/10 blur-[120px]" />

  <div className="relative flex items-center justify-between">

    <div>

      <span className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
        Premium Collection
      </span>

      <h1 className="mt-6 text-6xl font-extrabold tracking-tight">

        Bookmarked Notes

      </h1>

      <p className="mt-4 max-w-xl text-lg text-slate-300">

        Your personal library of important notes,
        beautifully organized for instant access.

      </p>

    </div>

    <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-500 p-7 shadow-xl">

      <Bookmark
        size={60}
        className="text-white"
      />

    </div>

  </div>

</div>

      {/* Search */}

      <div className="relative mt-10">

        <Search
          className="absolute left-4 top-3 text-gray-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search bookmarked notes..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 text-white outline-none"
        />

      </div>

      {/* Empty State */}

      {filteredNotes.length === 0 ? (

        <div className="mt-24 text-center">

          <Bookmark
            size={70}
            className="mx-auto text-yellow-500"
          />

          <h2 className="mt-6 text-3xl font-bold text-white">
            No Bookmarks Yet
          </h2>

          <p className="mt-3 text-gray-400">
            Bookmark notes to access them quickly.
          </p>

        </div>

      ) : (

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {filteredNotes.map((note) => (

            <div
              key={note._id}
              className="rounded-3xl border border-slate-700 bg-slate-900 p-6 transition hover:border-indigo-500"
            >

              <div className="flex items-center justify-between">

                <FileText
                  className="text-indigo-400"
                  size={28}
                />

                <button
                  onClick={() =>
                    removeBookmark(note._id)
                  }
                >
                  <Bookmark
                    size={24}
                    className="fill-yellow-400 text-yellow-400"
                  />
                </button>

              </div>

              <h2 className="mt-5 text-2xl font-bold text-white">
                {note.title}
              </h2>

              <p className="mt-3 line-clamp-3 text-gray-400">
                {note.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">

                <User size={16} />

                {note.uploadedBy?.name}

              </div>

              <div className="mt-6 flex items-center justify-between">

                <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm text-white">
                  {note.subject}
                </span>

                <span className="text-gray-400">
                  Sem {note.semester}
                </span>

              </div>

              <div className="mt-8 flex items-center justify-between">

                <div className="flex items-center gap-5">

                  <div className="flex items-center gap-2">

                    <Heart
                      size={18}
                      className="text-red-500"
                    />

                    <span className="text-white">
                      {note.likes.length}
                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <Download
                      size={18}
                      className="text-cyan-400"
                    />

                    <span className="text-white">
                      {note.downloads}
                    </span>

                  </div>

                </div>

                <a
                  href={note.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Download
                </a>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Bookmarks;