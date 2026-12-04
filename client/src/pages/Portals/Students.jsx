import { memo, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import { toast } from 'react-hot-toast';
import { BookOpen } from "lucide-react";
import MobileLoader from "../../components/Loader/MobileLoader";
import Button from "../../components/Buttons/Button";
import NoteCard from "../../components/Cards/NoteCard";
import NoteCardEmpty from "../../components/Cards/NoteCardEmpty";
import NoteCardSkeleton from "../../components/Cards/NoteCardSkeleton";
import NoteFilters from "../../components/Filters/NoteFilters";

const API_URL = import.meta.env.VITE_API_URL;
const validSemesters = ["1", "2", "3", "4"];

const sortNotes = (notes, order) => {
  return [...notes].sort((a, b) => {
    const aQB = a.unit === "QB";
    const bQB = b.unit === "QB";

    // Question Bank always on top
    if (aQB && !bQB) return -1;
    if (!aQB && bQB) return 1;
    if (aQB && bQB) return 0;

    const diff = Number(a.unit) - Number(b.unit);
    return order === "asc" ? diff : -diff;
  });
};

const Students = () => {
  const [searchParams] = useSearchParams();
  const initialRequestedSemester = useRef(searchParams.get("semester"));

  const handleDownload = async (fileUrl, fileName) => {
    try {
      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error("File download failed");
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = fileName || "download.pdf";

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Download successful!");
    } catch (error) {
      console.error("Download Error:", error);
      toast.error("Could not download the file. Please try again.");
    }
  };
  const [notes, setNotes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedSemester, setSelectedSemester] = useState(() => {
    const semester = searchParams.get("semester");
    return validSemesters.includes(semester) ? semester : "all";
  });
  const [selectedSubject, setSelectedSubject] = useState("all");
  const hasManualFilterSelection = useRef(false);
  const hasInitializedSemester = useRef(false);

   const unitOrder = "asc"; // "asc" = 1 to 5

 
useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  toast.success("Student login successful!");

  const startTime = Date.now();
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const minimumLoadingTime = isMobile ? 1500 : 0;

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/notes`);

      if (!Array.isArray(res.data)) {
        throw new Error("Invalid notes response");
      }

      setNotes(res.data);

      if (!hasInitializedSemester.current) {
        hasInitializedSemester.current = true;

        if (
          !hasManualFilterSelection.current &&
          !validSemesters.includes(initialRequestedSemester.current)
        ) {
          const availableSemesters = [
            ...new Set(
              res.data
                .map((note) => String(note.semester))
                .filter((semester) => validSemesters.includes(semester))
            ),
          ];
          const initialSemester = availableSemesters.length
            ? availableSemesters[
                Math.floor(Math.random() * availableSemesters.length)
              ]
            : "1";

          setSelectedSemester(initialSemester);
          setSelectedSubject("all");
        }
      }

    } catch (err) {
      console.error("Notes fetch error:", err);
      setNotes([]);
      toast.error("Unable to load notes. Please try again.");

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

  fetchNotes();
}, []);


  // Subjects that exist in the selected semester (taken from the database notes)
const availableSubjects = [
  ...new Set(
    notes
  .filter(note => selectedSemester === "all" || String(note.semester) === selectedSemester)
      .map(note => note.subject?.trim())
      .filter(Boolean)
  ),
].sort();

const filteredNotes = notes.filter(note =>
  (selectedSemester === "all" || String(note.semester) === selectedSemester) &&
  (selectedSubject === "all" || note.subject?.trim() === selectedSubject)
);
const sortedNotes = sortNotes(filteredNotes, unitOrder);
const visibleNotes = sortedNotes.slice(0, visibleCount);
return (
  <PageLayout centered={false}>
{/* Mobile Loading Animation */}
{loading && (
  <MobileLoader
    title="Loading Notes"
    description="Fetching your study materials..."
    icon={BookOpen}
  />
)}
      
<div
  className={`flex flex-col items-center w-full font-[font1] ${
    loading ? "invisible md:visible" : ""
  }`}
>
  <PageHeader
    title="Study Resources"
    description="Find verified materials by Semester and Subject"
  />

    <NoteFilters
      selectedSemester={selectedSemester}
      selectedSubject={selectedSubject}
      availableSubjects={availableSubjects}
      onSemesterChange={(semester) => {
        hasManualFilterSelection.current = true;
        setSelectedSemester(selectedSemester === semester ? "all" : semester);
        setSelectedSubject("all");
        setVisibleCount(3);
        window.dispatchEvent(new Event("stars-shuffle"));
      }}
      onSubjectChange={(subject) => {
        hasManualFilterSelection.current = true;
        setSelectedSubject(subject);
        setVisibleCount(3);
      }}
    />


        {/* Grid Container */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 w-full max-w-7xl justify-items-center pb-24 min-h-[400px] content-start">

{loading ? (
  <>
    {[1, 2, 3].map((item) => (
      <NoteCardSkeleton key={item} />
    ))}
  </>
) : (
  <>
    {/* Note Cards */}
    {visibleNotes.map((note, index) => (
      <NoteCard
        key={note._id || index}
        note={note}
        onDownload={handleDownload}
      />
    ))}
  </>
)}

{!loading && filteredNotes.length === 0 && (
  <NoteCardEmpty
    hasNotes={notes.length > 0}
    onReset={() => {
      setSelectedSemester("all");
      setSelectedSubject("all");
      setVisibleCount(3);
      window.dispatchEvent(new Event("stars-shuffle"));
    }}
  />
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

export default memo(Students);