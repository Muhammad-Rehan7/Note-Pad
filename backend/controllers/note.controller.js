import mongoose from "mongoose";

import Note from "../models/note.model.js";

export const getNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const userId = req.user._id;
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: "note id not found" });
    }
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }
    if (note.user.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "unauthorized: can not get this note" });
    }
    res.status(200).json({ message: "note found successfully", data: note });
  } catch (error) {
    console.log("error in get note controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id });
    res.status(200).json({ data: notes });
  } catch (error) {
    console.error("Get all notes error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res
        .status(200)
        .json({ message: "title and Content are required" });
    }
    const note = new Note({ title, content, user: req.user._id });
    const newNote = await note.save();
    res
      .status(201)
      .json({ message: "Note Created Successfully", data: newNote });
  } catch (error) {
    console.log("Error in Create Note Controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const userId = req.user._id;
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (note.user.toString() !== userId.toString()) {
      return res
        .status(401)
        .json({ message: "Not authorized to delet this note" });
    }
    const deletedNote = await Note.findByIdAndDelete(noteId);
    res
      .status(200)
      .json({ message: "note deleted successfully", data: deletedNote });
  } catch (error) {
    console.log("error in deleted note controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const userId = req.user._id;
    const { title, content } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "title and content are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(401).json({ message: "Invalid Note ID" });
    }
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (note.user.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "not authorized to update this note" });
    }
    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { title, content },
      { new: true }
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res
      .status(200)
      .json({ message: "note updated successfully", data: updatedNote });
  } catch (error) {
    console.log("error in updateNot controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
