import axiosInstance from "./axiosInstance.js";

export const getNotesApi = (params) => axiosInstance.get("/notes", { params });
export const getNoteByIdApi = (id) => axiosInstance.get(`/notes/${id}`);
export const uploadNoteApi = (formData) =>
  axiosInstance.post("/notes", formData, { headers: { "Content-Type": "multipart/form-data" } });
export const downloadNoteApi = (id) => axiosInstance.get(`/notes/${id}/download`, { responseType: "blob" });
export const toggleLikeApi = (id) => axiosInstance.post(`/notes/${id}/like`);
export const toggleBookmarkApi = (id) => axiosInstance.post(`/notes/${id}/bookmark`);
export const addCommentApi = (id, text) => axiosInstance.post(`/notes/${id}/comments`, { text });
export const deleteNoteApi = (id) => axiosInstance.delete(`/notes/${id}`);
