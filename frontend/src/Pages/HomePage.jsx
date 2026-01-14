import { useEffect } from "react";
import { useNoteStore } from "../store/noteStore.js";
import NoteCard from "../component/NoteCard.jsx";
// import NotesNotFound from "../component/NotesNotFound.jsx";

const HomePage = () => {
  const { notes, isLoadingAllNotes, getAllNotes } = useNoteStore();

  useEffect(() => {
    getAllNotes();
  }, [getAllNotes]);

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isLoadingAllNotes && (
          <div className="text-center text-primary py-10">Loading notes...</div>
        )}

        {/* {notes.length === 0 && <NotesNotFound />} */}

        {notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
