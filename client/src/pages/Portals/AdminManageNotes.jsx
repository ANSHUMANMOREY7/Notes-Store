import { memo, useEffect, useState } from 'react';
import axios from 'axios';
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import { toast } from 'react-hot-toast';
const API_URL = import.meta.env.VITE_API_URL;
import { BookOpen, Trash2, FileText } from "lucide-react";
import MobileLoader from "../../components/Loader/MobileLoader";
import Button from "../../components/Buttons/Button";
import NoteCard from "../../components/Cards/NoteCard";
import NoteCardSkeleton from "../../components/Cards/NoteCardSkeleton";

const AdminManageNotes = () => {
  
  const [notes, setNotes] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchNotes = async () => {
  const startTime = Date.now();
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const minimumLoadingTime = isMobile ? 1500 : 0;

  try {
    setLoading(true);

    const res = await axios.get(`${API_URL}/api/notes`);

    if (!Array.isArray(res.data)) {
      throw new Error("Invalid notes response");
    }

    setNotes(res.data);

  } catch (err) {
    console.error(err);
    toast.error("Unable to load notes. Please check your connection.");

  } finally {
    const elapsedTime = Date.now() - startTime;

    const remainingTime = Math.max(
      0,
      minimumLoadingTime - elapsedTime
    );

    await new Promise(resolve =>
      setTimeout(resolve, remainingTime)
    );

    setLoading(false);

    if (isMobile) {
      window.dispatchEvent(new Event("stars-shuffle"));
    }
  }
};
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    fetchNotes();
  }, []);

 const handleDelete = (id) => {
  toast.custom(
    (t) => (
      <div className="bg-[#1a1717] text-white border border-white/10 rounded-2xl p-5 shadow-2xl w-[360px] max-w-[90vw]">

        <div className="flex items-start gap-3 mb-5">

          <div className="bg-red-500/10 p-3 rounded-full">
            <Trash2 className="w-6 h-6 text-red-400" />
          </div>

          <div>
            <h3 className="font-bold text-base mb-1">
              Delete PDF Permanently?
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              This PDF will be permanently deleted.
              This action cannot be undone.
            </p>
          </div>

        </div>

<div className="flex gap-3">

  <Button
    label="Cancel"
    variant="secondary-outline"
    className="flex-1"
    onClick={() => toast.remove(t.id)}
  />

  <Button
    label="Delete PDF"
    variant="solid-red"
    className="flex-1"
    onClick={async () => {
      toast.remove(t.id);
      await executeDeletion(id);
    }}
  />

</div>
      </div>
    ),
    {
      id: "delete-confirmation",
      duration: Infinity,
      position: "top-center",
    }
  );
};

  // Separated Deletion Logic
  const executeDeletion = async (id) => {
    const loadingId = toast.loading("Purging from database...");
    try {
      setDeletingId(id);

const token = sessionStorage.getItem("adminToken");

await axios.delete(`${API_URL}/api/notes/${id}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted!", { id: loadingId });
    } catch (err) {
      console.error("Delete Error:", err);
      toast.error("Failed to delete.", { id: loadingId });
    } finally {
      setDeletingId(null);
    }
  };

  const availableSubjects = [...new Set(
    notes
      .filter((note) =>
        selectedSemester === "all" || String(note.semester) === selectedSemester
      )
      .map((note) => note.subject)
      .filter((subject) => typeof subject === "string")
      .map((subject) => subject.trim())
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));

  
const getUnitOrder = (unit) => {
  if (String(unit).toUpperCase() === "QB") return 0;

  const number = Number(unit);
  return Number.isInteger(number) && number >= 1 && number <= 5
    ? number
    : 6;
};

const filteredNotes = notes
  .filter((note) =>
    (selectedSemester === "all" ||
      String(note.semester) === selectedSemester) &&
    (selectedSubject === "all" ||
      note.subject?.trim() === selectedSubject)
  )
  .sort((a, b) => {
    const semesterDiff =
      Number(a.semester) - Number(b.semester);

    if (semesterDiff !== 0) return semesterDiff;

    const subjectDiff = (a.subject || "").localeCompare(
      b.subject || ""
    );

    if (subjectDiff !== 0) return subjectDiff;

    return getUnitOrder(a.unit) - getUnitOrder(b.unit);
  });


  const visibleNotes = filteredNotes.slice(0, visibleCount);
return (
  <PageLayout centered={false}>

{/* Mobile Loading Animation */}
{loading && (
  <MobileLoader
    title="Loading Library"
    description="Fetching uploaded notes..."
    icon={FileText}
  />
)}
<div
  className={`flex flex-col items-center w-full font-[font1] ${
    loading ? "invisible md:visible" : ""
  }`}
>
  <PageHeader
    title="Admin Notes Manager"
    description="Review all uploaded notes, open them for inspection, or remove outdated content."
  />

        <div className="w-full max-w-4xl mb-8 md:mb-10 flex flex-col md:flex-row gap-3">
          {/* Semester buttons */}
          <div className="grid grid-cols-4 gap-3 md:flex-1">
           {["1", "2", "3", "4"].map((sem) => (
  <Button
    key={sem}
    label={`Sem ${sem}`}
    variant="filter"
    className={selectedSemester === sem ? "is-active" : ""}
    onClick={() => {
      setSelectedSemester(selectedSemester === sem ? "all" : sem);
      setSelectedSubject("all");
      window.dispatchEvent(new Event("stars-shuffle"));
    }}
  />
))}
          </div>

          {/* Subject dropdown */}
          <select
            value={selectedSubject}
            onChange={(e) => {
              setSelectedSubject(e.target.value);
              setVisibleCount(3);
            }}
            className="md:w-72 px-4 py-3 rounded-xl text-sm font-semibold bg-black/60 border border-purple-500/30 text-white outline-none focus:border-purple-400 transition backdrop-blur-md cursor-pointer"
          >
            <option value="all" className="bg-black text-white">All Subjects</option>
            {availableSubjects.map((subject) => (
              <option key={subject} value={subject} className="bg-black text-white">
                {subject}
              </option>
            ))}
          </select>
        </div>


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 w-full max-w-7xl justify-items-center pb-24 min-h-[400px] content-start">

  {loading ? (
    <>
      {[1, 2, 3].map((item) => (
        <NoteCardSkeleton key={item} />
      ))}
    </>
  ) : filteredNotes.length === 0 ? (
            
<div className="col-span-1 w-full h-full">
  <div className="bg-black/70 text-white p-6 min-h-[340px] rounded-2xl flex flex-col gap-4 shadow-2xl border border-white/5 w-full h-full backdrop-blur-md">

  {/* Badge + Book Icon */}
<div className="flex items-center justify-between">

  <span className="text-xs font-bold text-red-400 uppercase tracking-widest bg-red-500/15 px-4 py-2 rounded-full flex items-center gap-2">
    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
    Manage Resources
  </span>

  <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center shadow-[0_0_25px_rgba(239,68,68,0.15)]">
    <BookOpen className="w-6 h-6 text-red-400" />
  </div>

</div>

    {/* Heading + Description */}
    <div className="flex flex-col gap-2">
      <h3 className="text-2xl font-bold tracking-tight">
        {notes.length === 0 ? "No Notes Available" : "No Notes Found"}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed">
        {notes.length === 0
          ? "No study materials have been uploaded yet."
          : "No notes match your selected filters. Try another semester or subject."}
      </p>
    </div>

   {/* Reset Filters */}
{notes.length > 0 && (
  <Button
    label="View All Notes"
    variant="primary"
    className="w-full mt-auto"
    onClick={() => {
      setSelectedSemester("all");
      setSelectedSubject("all");
      setVisibleCount(3);
      window.dispatchEvent(new Event("stars-shuffle"));
    }}
  />
)}
  </div>
</div>

          ) : (
            
    visibleNotes.map((note) => (
      <NoteCard
        key={note._id}
        note={note}
        mode="admin"
        onDelete={handleDelete}
        deleting={deletingId === note._id}
      />
    ))

                    )}
        </div>

{/* Load More Button */}
<div className="w-full flex justify-center items-center h-24 -mt-12">
  {!loading && visibleCount < filteredNotes.length && (
    <Button
      label="Load More"
      variant="purple"
      onClick={() => setVisibleCount(prev => prev + 3)}
    />
  )}
</div>
            </div>
    </PageLayout>
  );
};

export default memo(AdminManageNotes);