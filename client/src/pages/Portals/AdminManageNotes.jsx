import { memo, useEffect, useState } from 'react';
import axios from 'axios';
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import { toast } from 'react-hot-toast';
const API_URL = import.meta.env.VITE_API_URL;
import { Trash2, FileText } from "lucide-react";
import MobileLoader from "../../components/Loader/MobileLoader";
import Button from "../../components/Buttons/Button";
import NoteCard from "../../components/Cards/NoteCard";
import NoteCardEmpty from "../../components/Cards/NoteCardEmpty";
import NoteCardSkeleton from "../../components/Cards/NoteCardSkeleton";
import ConfirmActionToast from "../../components/Toasts/ConfirmActionToast";
import NoteFilters from "../../components/Filters/NoteFilters";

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
        <ConfirmActionToast
          icon={<Trash2 className="w-6 h-6 text-red-400" />}
          title="Delete PDF Permanently?"
          description="This PDF will be permanently deleted. This action cannot be undone."
          actionLabel="Delete PDF"
          onCancel={() => toast.remove(t.id)}
          onConfirm={async () => {
            toast.remove(t.id);
            await executeDeletion(id);
          }}
        />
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

        <NoteFilters
          selectedSemester={selectedSemester}
          selectedSubject={selectedSubject}
          availableSubjects={availableSubjects}
          onSemesterChange={(semester) => {
            setSelectedSemester(selectedSemester === semester ? "all" : semester);
            setSelectedSubject("all");
            window.dispatchEvent(new Event("stars-shuffle"));
          }}
          onSubjectChange={(subject) => {
            setSelectedSubject(subject);
            setVisibleCount(3);
          }}
        />


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 w-full max-w-7xl justify-items-center pb-24 min-h-[400px] content-start">

  {loading ? (
    <>
      {[1, 2, 3].map((item) => (
        <NoteCardSkeleton key={item} />
      ))}
    </>
  ) : filteredNotes.length === 0 ? (

    <NoteCardEmpty
      hasNotes={notes.length > 0}
      onReset={() => {
        setSelectedSemester("all");
        setSelectedSubject("all");
        setVisibleCount(3);
        window.dispatchEvent(new Event("stars-shuffle"));
      }}
    />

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