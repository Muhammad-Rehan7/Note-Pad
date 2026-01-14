import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useNoteStore = create((set) => ({
  notes: [],
  isLoadingAllNotes: false,
  isCreatingNote: false,
  isDeletingNote: false,
  isLoadingNote: false,
  isUpdatingNote: false,
  currentNote: { title: "", content: "" },

  getNote: async (noteId) => {
    set({ isLoadingNote: true });
    try {
      const res = await axiosInstance.get(`/note/getnote/${noteId}`);
      return res.data.data;
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLoadingNote: false });
    }
  },
  getAllNotes: async () => {
    set({ isLoadingAllNotes: true });
    console.log("Fetching all notes");
    try {
      const res = await axiosInstance.get("/note/getallnotes");
      set({ notes: res.data.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLoadingAllNotes: false });
    }
  },

  createNote: async (data) => {
    set({ isCreatingNote: true });
    console.log("Creating note with data:", data);
    try {
      const res = await axiosInstance.post("/note/createnote", data);
      set((state) => ({ notes: [res.data, ...state.notes] }));
      toast.success("Note created successfully");
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isCreatingNote: false });
    }
  },

  deleteNote: async (noteId) => {
    set({ isDeletingNote: true });
    try {
      await axiosInstance.delete(`/note/deleteNote/${noteId}`);
      set((state) => ({
        notes: state.notes.filter((note) => note._id !== noteId),
      }));
      toast.success("Note deleted successfully");
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isDeletingNote: false });
    }
  },

  updateNote: async (noteId, data) => {
    set({ isUpdatingNote: true });
    try {
      await axiosInstance.put(`/note/updateNote/${noteId}`, data);
      set((state) => ({
        notes: state.notes.filter((note) => note._id !== noteId),
      }));
      toast.success("Note updated successfully");
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUpdatingNote: false });
    }
  },
}));
