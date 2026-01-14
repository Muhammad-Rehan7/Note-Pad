import express from "express";

import {
  getAllNotes,
  createNote,
  deleteNote,
  updateNote,
  getNote,
} from "../controllers/note.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.get("/getnote/:id", protectRoute, getNote);
router.get("/getallnotes", protectRoute, getAllNotes);
router.post("/createnote", protectRoute, createNote);
router.delete("/deleteNote/:id", protectRoute, deleteNote);
router.put("/updateNote/:id", protectRoute, updateNote);

export default router;
