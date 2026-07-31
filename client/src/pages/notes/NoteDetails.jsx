import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Calendar,
  User,
  Eye,
  Heart,
  Bookmark,
  Download,
  Trash2,
  Send,
  FileText,
} from "lucide-react";

import Spinner from "../../components/common/Spinner";

import {
  getNoteByIdApi,
  downloadNoteApi,
  toggleLikeApi,
  toggleBookmarkApi,
  addCommentApi,
  deleteNoteApi,
} from "../../api/noteApi";

const NoteDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const [comment, setComment] = useState("");

  /* ==========================================
                Fetch Note
  ========================================== */

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => getNoteByIdApi(id),
  });

  const note = data?.data?.data;

  /* ==========================================
                Like Mutation
  ========================================== */

  const likeMutation = useMutation({
    mutationFn: () => toggleLikeApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["note", id],
      });

      toast.success("Like updated");
    },

    onError: () => {
      toast.error("Unable to update like");
    },
  });

  /* ==========================================
             Bookmark Mutation
  ========================================== */

  const bookmarkMutation = useMutation({
    mutationFn: () => toggleBookmarkApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["note", id],
      });

      toast.success("Bookmark updated");
    },

    onError: () => {
      toast.error("Unable to bookmark");
    },
  });

  /* ==========================================
              Comment Mutation
  ========================================== */

  const commentMutation = useMutation({
    mutationFn: () => addCommentApi(id, comment),

    onSuccess: () => {
      setComment("");

      queryClient.invalidateQueries({
        queryKey: ["note", id],
      });

      toast.success("Comment added");
    },

    onError: () => {
      toast.error("Unable to add comment");
    },
  });

  /* ==========================================
               Delete Mutation
  ========================================== */

  const deleteMutation = useMutation({
    mutationFn: () => deleteNoteApi(id),

    onSuccess: () => {
      toast.success("Note deleted");

      queryClient.invalidateQueries({
        queryKey: ["notes"],
      });

      navigate("/notes");
    },

    onError: () => {
      toast.error("Unable to delete note");
    },
  });

  if (isLoading) {
    return <Spinner />;
  }

  if (isError || !note) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          Failed to load note.
        </h2>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      <Link
        to="/notes"
        className="mb-8 inline-flex items-center gap-2 rounded-xl bg-gray-100 px-5 py-3 font-semibold transition hover:bg-gray-200"
      >
        <ArrowLeft size={18} />
        Back to Notes
      </Link>

      <div className="grid gap-8 lg:grid-cols-3"></div>
              {/* ================= LEFT SECTION ================= */}

        <div className="space-y-6 lg:col-span-2">

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <h1 className="text-4xl font-bold">
              {note.title}
            </h1>

            <p className="mt-5 leading-8 text-gray-600">
              {note.description || "No description available."}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              <div className="rounded-2xl bg-blue-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-blue-700">
                  <BookOpen size={18} />
                  Subject
                </div>

                <p className="mt-2 text-lg">
                  {note.subject}
                </p>
              </div>

              <div className="rounded-2xl bg-green-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-green-700">
                  <GraduationCap size={18} />
                  Department
                </div>

                <p className="mt-2 text-lg">
                  {note.department}
                </p>
              </div>

              <div className="rounded-2xl bg-yellow-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-yellow-700">
                  <Calendar size={18} />
                  Semester
                </div>

                <p className="mt-2 text-lg">
                  {note.semester}
                </p>
              </div>

              <div className="rounded-2xl bg-purple-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-purple-700">
                  <User size={18} />
                  Uploaded By
                </div>

                <p className="mt-2 text-lg">
                  {note.uploadedBy?.name}
                </p>
              </div>

            </div>

            {/* ================= ACTION BUTTONS ================= */}

            <div className="mt-10 flex flex-wrap gap-4">

              <button
                onClick={() => likeMutation.mutate()}
                className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-600"
              >
                <Heart size={18} />
                Like ({note.likes?.length || 0})
              </button>

              <button
                onClick={() => bookmarkMutation.mutate()}
                className="flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-white transition hover:bg-yellow-600"
              >
                <Bookmark size={18} />
                Bookmark
              </button>

              <button
                onClick={() =>
                  window.open(note.fileUrl, "_blank")
                }
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                <Eye size={18} />
                View
              </button>

          <button
               onClick={() => {
                 window.open(
                   `http://localhost:5000/api/notes/${id}/download`,
                   "_blank"
                 );
               }}
               className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                >
            <Download size={18} />
               Download
            </button>

              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Delete this note permanently?"
                    )
                  ) {
                    deleteMutation.mutate();
                  }
                }}
                className="flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition hover:bg-red-800"
              >
                <Trash2 size={18} />
                Delete
              </button>

            </div>

          </div>
                  {/* ================= RIGHT SECTION ================= */}

        <div className="space-y-6">

          {/* File Info */}

          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" size={24} />
              <h2 className="text-xl font-bold">
                File Information
              </h2>
            </div>

            <div className="mt-6 space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  File Type
                </span>

                <span className="font-semibold uppercase">
                  {note.fileType}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  Size
                </span>

                <span className="font-semibold">
                  {note.fileSizeKB} KB
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  Downloads
                </span>

                <span className="font-semibold">
                  {note.downloads}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  Uploaded
                </span>

                <span className="font-semibold">
                  {new Date(
                    note.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>

            </div>

          </div>

          {/* Comments */}

          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold">
              Comments
            </h2>

            <div className="space-y-4">

              {note.comments?.length > 0 ? (

                note.comments.map((item) => (

                  <div
                    key={item._id}
                    className="rounded-xl bg-gray-100 p-4"
                  >

                    <p className="font-semibold">
                      {item.user?.name}
                    </p>

                    <p className="mt-2 text-gray-600">
                      {item.text}
                    </p>

                  </div>

                ))

              ) : (

                <p className="text-gray-500">
                  No comments yet.
                </p>

              )}

            </div>

            <div className="mt-8 flex gap-3">

              <input
                type="text"
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                placeholder="Write a comment..."
                className="flex-1 rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
              />

              <button
                onClick={() => commentMutation.mutate()}
                disabled={!comment.trim()}
                className="rounded-xl bg-blue-600 px-5 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                <Send size={18} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default NoteDetails;