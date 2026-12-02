import { memo, useEffect, useState } from 'react';
import axios from 'axios';
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import { toast } from 'react-hot-toast';
import { BookOpen } from "lucide-react";
import MobileLoader from "../../components/Loader/MobileLoader";
import Button from "../../components/Buttons/Button";
import NoteCard from "../../components/Cards/NoteCard";
import NoteCardSkeleton from "../../components/Cards/NoteCardSkeleton";

const API_URL = import.meta.env.VITE_API_URL;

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
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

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
const safeNotes = Array.isArray(notes) ? notes : [];

const availableSubjects = [
  ...new Set(
    safeNotes
  .filter(note => selectedSemester === "all" || String(note.semester) === selectedSemester)
      .map(note => note.subject?.trim())
      .filter(Boolean)
  ),
].sort();

const filteredNotes = safeNotes.filter(note =>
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
      setVisibleCount(3);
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
    {/* Unit order dropdown */}
  
</div>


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

          {/* Centered No-Results Card - Moved INSIDE the Grid Div */}
          

{!loading && filteredNotes.length === 0 && (
  <div className="col-span-1 w-full h-full">
    <div className="bg-black/70 text-white p-6 rounded-2xl flex flex-col gap-4 shadow-2xl border border-white/5 w-full h-full min-h-[340px] backdrop-blur-md">

    {/* Badge + Book Icon */}
<div className="flex items-center justify-between">

  <span className="text-xs font-bold text-red-400 uppercase tracking-widest bg-red-500/15 px-4 py-2 rounded-full flex items-center gap-2">
    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
    Study Materials
  </span>

  <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center shadow-[0_0_25px_rgba(239,68,68,0.15)]">
    <BookOpen className="w-6 h-6 text-red-400" />
  </div>

</div>

      {/* Heading + Description */}
      <div className="flex flex-col gap-3">
        <h3 className="text-2xl font-bold tracking-tight">
          {notes.length === 0
            ? "No Notes Available"
            : "Nothing Here Yet!"}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed">
          {notes.length === 0
            ? "Study materials haven't been uploaded yet. Check back soon!"
            : "No study materials match your selected filters. Try another semester or subject."}
        </p>
      </div>

{/* View All Notes */}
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