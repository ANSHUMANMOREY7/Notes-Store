import { memo, useState, useEffect } from "react";
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import {ShieldCheck,CloudUpload,FolderCog,ChartNoAxesCombined,} from "lucide-react";
import AnimatedIcon from "../../components/Icons/AnimatedIcon";
import Button from "../../components/Buttons/Button";
import PageCard from "../../components/Cards/PageCard";

const API_URL = import.meta.env.VITE_API_URL;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const getUnitLabel = (u) => (u === "QB" ? "Question Bank" : `Unit ${u}`);

const Admin = () => {
  const isAuth = sessionStorage.getItem("adminToken");
  const staffDetails = JSON.parse(
  sessionStorage.getItem("staffDetails") || "null"
  );
  const staffName = staffDetails?.name;
  const [showModal, setShowModal] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [file, setFile] = useState(null);

  const [subject, setSubject] = useState("");
  const [existingNotes, setExistingNotes] = useState([]);
  const [loadingSubjects, setLoadingSubjects] = useState(false);
  const [subjectLoadError, setSubjectLoadError] = useState(false);
  const [addingNewSubject, setAddingNewSubject] = useState(false);
  const [semester, setSemester] = useState("");
  const [unit, setUnit] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);

  const navigate = useNavigate();

  const dashboardCards = [
    {
      title: "Upload Notes",
      description:
        "Upload your PDF study materials and notes to the repository with few clicks.",
      icon: CloudUpload,
      iconContainerClass:
        "card-icon w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center",
      iconClass: "text-purple-400",
      cardClass: "",
      buttonLabel: "Start Upload",
      buttonVariant: "solid-purple",
      onClick: () => setShowModal(true),
    },
    {
      title: "Manage Notes",
      description:
        "Manage your existing library. You can permanently delete outdated files.",
      icon: FolderCog,
      iconContainerClass:
        "card-icon w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center",
      iconClass: "text-blue-400",
      cardClass: "hover-blue",
      buttonLabel: "View Library",
      buttonVariant: "solid-blue",
      onClick: () => navigate("/Admin/manage-notes"),
    },
    {
      title: "View Stats",
      description:
        "Track total storage and total number of active materials in your database.",
      icon: ChartNoAxesCombined,
      iconContainerClass:
        "card-icon w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center",
      iconClass: "text-green-400",
      cardClass: "hover-green",
      buttonLabel: "View Analytics",
      buttonVariant: "solid-green",
      onClick: () => navigate("/admin/stats"),
    },
    {
      title: "Manage Faculty",
      description:
        "Authorize faculty emails and manage their access permissions.",
      icon: ShieldCheck,
      iconContainerClass:
        "card-icon w-16 h-16 bg-amber-600/20 rounded-full flex items-center justify-center",
      iconClass: "text-amber-400",
      cardClass: "hover-amber",
      buttonLabel: "Manage Access",
      buttonVariant: "solid-amber",
      onClick: () => navigate("/admin/super-admin"),
      superAdminOnly: true,
    },
  ].filter((card) => !card.superAdminOnly || isSuperAdmin);

useEffect(() => {
  const checkSuperAdmin = async () => {
    try {
      const token = sessionStorage.getItem("adminToken");

      if (!token) return;

      const res = await axios.get(
        `${API_URL}/api/auth/session`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIsSuperAdmin(res.data.isSuperAdmin === true);

    } catch {
      setIsSuperAdmin(false);
    }
  };
  
  checkSuperAdmin();
}, []);
  // Fetch existing subjects when upload modal opens
  useEffect(() => {
    if (!showModal) return;

    const fetchSubjects = async () => {
      setLoadingSubjects(true);
      setSubjectLoadError(false);
      setExistingNotes([]);

      try {
        const res = await axios.get(`${API_URL}/api/notes`);
        setExistingNotes(res.data);
      } catch (error) {
        setSubjectLoadError(true);
        console.error("Failed to fetch subjects:", error);
        toast.error("Failed to load subjects");
      } finally {
        setLoadingSubjects(false);
      }
    };

    fetchSubjects();
  }, [showModal]);

  const availableSubjects = [
    ...new Map(
      existingNotes
        .filter((note) => Number(note.semester) === Number(semester))
        .filter((note) => note.subject?.trim())
        .map((note) => {
          const name = note.subject.trim().replace(/\s+/g, " ");
          return [name.toLowerCase(), name];
        })
    ).values(),
  ].sort((a, b) => a.localeCompare(b));

  const handleUpload = async (e) => {
e.preventDefault();
setUploadProgress(null);
setUploading(true);
    const formData = new FormData();

    formData.append("subject", subject);
    formData.append("semester", semester);
    formData.append("unit", unit);
    formData.append("description", description);
    formData.append("file", file);

    try {

      const token = sessionStorage.getItem("adminToken");

await axios.post(`${API_URL}/api/notes/upload`, formData, {
  headers: {
    Authorization: `Bearer ${token}`,
  },

  onUploadProgress: (progressEvent) => {
    if (progressEvent.total > 0) {
      const percentage = Math.floor(
        (progressEvent.loaded / progressEvent.total) * 100
      );

      setUploadProgress(Math.min(100, percentage));
    }
  },
});

      toast.success("Note uploaded successfully!");

      setShowModal(false);
      setFile(null);
      setSubject("");
      setSemester("");
      setAddingNewSubject(false);
      setUnit("");
      setDescription("");
} catch (err) {
  console.error(err);

  setShowModal(false);
  setFile(null);
  setSubject("");
  setSemester("");
  setAddingNewSubject(false);
  setUnit("");
  setDescription("");

  toast.error(
    err.response?.data?.message || "Error uploading file."
  );

} finally {
  setUploading(false);
  setUploadProgress(null);
}
  };
  const isProcessing = uploading && uploadProgress === 100;
  if (!isAuth) return <Navigate to="/admin-login" />;

  return (
  <>
    <PageLayout>
      <PageHeader
          title={staffName ? `Welcome, ${staffName}!` : "Admin Panel"}
          description="Manage your notes and uploads. Add, view, and delete study materials from a single secure dashboard."
      />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
      gap-5 md:gap-8 w-full max-w-7xl justify-items-center">

      {dashboardCards.map((card) => (
        <PageCard key={card.title} className={card.cardClass}>
          <div className={card.iconContainerClass}>
            <AnimatedIcon
              icon={card.icon}
              size={36}
              strokeWidth={1.5}
              className={card.iconClass}
            />
          </div>

          <h2 className="text-2xl font-bold">{card.title}</h2>
          <p className="text-gray-300 text-sm md:text-base">
            {card.description}
          </p>

          <Button
            label={card.buttonLabel}
            variant={card.buttonVariant}
            className="px-8 w-full mt-auto"
            onClick={card.onClick}
          />
        </PageCard>
      ))}

    </div>
    </PageLayout>

    {showModal && (
  <div className="upload-modal fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-2">
               <div className="relative bg-[#121212] border border-white/10 p-5 md:p-8 rounded-3xl w-full max-w-md shadow-2xl max-md:max-h-[calc(100dvh-2rem)] max-md:overflow-y-auto overscroll-contain">
              <h2 className="text-2xl font-bold mb-2 text-purple-400">Add New Note</h2>
              <form onSubmit={handleUpload}>
                <fieldset
                  disabled={uploading}
                  className="flex flex-col gap-2.5 md:gap-3 disabled:cursor-not-allowed"
                >
                  {/* Semester */}
                  <select
                    required
                    className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-purple-500 text-gray-400"
                    value={semester}
                    onChange={(e) => {
                      setSemester(e.target.value);
                      setSubject("");
                      setAddingNewSubject(false);
                    }}
                  >
                    <option value="" className="bg-black">
                      Select Semester
                    </option>

                    {[1, 2, 3, 4].map((sem) => (
                      <option key={sem} value={sem} className="bg-black">
                        Semester {sem}
                      </option>
                    ))}
                  </select>

                  {/* Subject */}
                  <select
                    required
                    disabled={!semester || loadingSubjects || uploading || subjectLoadError}
                    className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-purple-500 text-gray-400 disabled:opacity-40 disabled:cursor-not-allowed"
                    value={addingNewSubject ? "__new__" : subject}
                    onChange={(e) => {
                      if (e.target.value === "__new__") {
                        setAddingNewSubject(true);
                        setSubject("");
                      } else {
                        setAddingNewSubject(false);
                        setSubject(e.target.value);
                      }
                    }}
                  >
                    <option value="" className="bg-black">
                      {loadingSubjects
                        ? "Loading Subjects..."
                        : !semester
                          ? "Select Semester First"
                          : "Select Subject"}
                    </option>

                    {availableSubjects.map((sub) => (
                      <option key={sub} value={sub} className="bg-black">
                        {sub}
                      </option>
                    ))}

                    <option value="__new__" className="bg-black">
                      + Add New Subject
                    </option>
                  </select>

                  {/* Subject Name Box */}
                  <input
                    type="text"
                    placeholder={
                      addingNewSubject
                        ? "Enter New Subject Name"
                        : "Selected Subject Name"
                    }
                    required={addingNewSubject}
                    disabled={!addingNewSubject || uploading}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full min-w-0 h-[50px] p-3 rounded-xl outline-none transition-all duration-300 ${addingNewSubject
                        ? "bg-white/5 border border-white/10 text-white focus:border-purple-500"
                        : "bg-white/[0.02] border border-dashed border-white/10 text-gray-500 cursor-not-allowed"
                      }`}
                  />

                  {/* Unit */}
                  <select
                    required
                    className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-purple-500 text-gray-400"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  >
                    <option value="" className="bg-black">Select Unit</option>
                    {[1, 2, 3, 4, 5, "QB"].map((u) => (
                      <option key={u} value={u} className="bg-black">
                        {getUnitLabel(u)}
                      </option>
                    ))}
                  </select>

                  {/* About Notes */}
                  <textarea
                    placeholder="About these notes (optional)"
                    rows="3"
                    className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-purple-500 text-white resize-none h-20 md:h-auto"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <input
                    type="file" accept="application/pdf" required
className="text-sm text-gray-400 file:bg-purple-600 file:text-white file:border-0 file:px-4 file:py-3 file:rounded-xl file:cursor-pointer file:hover:bg-purple-500 file:transition-colors file:duration-200 file:mr-3 disabled:opacity-50 disabled:file:cursor-not-allowed"
onChange={(e) => {
  const selectedFile = e.target.files[0];

  // Validate file type
  if (!selectedFile || selectedFile.type !== "application/pdf") {
    setFile(null);
    e.target.value = "";

    if (selectedFile) {
      toast.error("Please select a valid PDF file");
    }

    return;
  }

  // Validate file size
  if (selectedFile.size > MAX_FILE_SIZE) {
    setFile(null);
    e.target.value = "";

    toast.error("PDF exceeds 10 MB. Please compress it before uploading.");

    return;
  }

  setFile(selectedFile);
}}
                  />
<p className="text-xs text-gray-500">
  PDF only · Maximum file size: 10 MB
</p>                 

<div className="flex gap-3 mt-2 md:mt-4 h-12">

  {/* Cancel Button */}
  <Button
    label="Cancel"
    variant="secondary"
    className="flex-1"
    type="button"
    disabled={uploading}
    onClick={() => {
      setShowModal(false);
      setSubject("");
      setSemester("");
      setUnit("");
      setDescription("");
      setFile(null);
      setAddingNewSubject(false);
    }}
  />

  {/* Upload Button */}
  <Button
    label="Upload"
    variant="solid-purple"
    className="flex-1"
    type="submit"
    disabled={
      uploading ||
      loadingSubjects ||
      subjectLoadError ||
      !semester ||
      !subject.trim() ||
      !unit ||
      !file
    }
  />

</div>                    
</fieldset>
</form>
{/* Half Card Upload Animation */}
{uploading && (
  <div
    role="status"
    className="absolute bottom-0 left-0 right-0 h-[48%] z-20 bg-gradient-to-b from-[#121212] to-[#241334] rounded-b-3xl flex flex-col items-center justify-center gap-3 px-6 text-center border-t border-purple-500/20"
  >
    {/* Upload Progress Ring */}
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full -rotate-90"
      >
        {/* Background Ring */}
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-purple-500/20"
        />

        {/* Actual Progress Ring */}
        {uploadProgress !== null && !isProcessing && (
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - uploadProgress}
            className="text-purple-500 transition-all duration-300 ease-out"
          />
        )}
      </svg>

      {/* Indeterminate Ring */}
      {(uploadProgress === null || isProcessing) && (
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-purple-500 border-r-purple-500/30 animate-spin" />
      )}

      {/* Animated Upload Icon */}
      <AnimatedIcon
        icon={CloudUpload}
        size={36}
        strokeWidth={1.5}
        className="text-purple-400"
      />
    </div>

    {/* Dynamic Heading */}
    <h2 className="font-[font1] text-xl sm:text-2xl font-bold tracking-wide text-white">
      {isProcessing ? "Processing PDF" : "Uploading Notes"}
    </h2>

    {/* Dynamic Description */}
    <p className="text-gray-400 text-xs sm:text-sm">
      {isProcessing
        ? "Saving your notes to the repository..."
        : "Securely uploading your PDF..."}
    </p>

    {/* Progress Information */}
    <div className="w-full max-w-[280px] space-y-2">

      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400">
          {isProcessing ? "Finalizing upload" : "Upload progress"}
        </span>

        <span className="text-purple-400 font-semibold">
          {isProcessing
            ? "Processing..."
            : uploadProgress === null
              ? "Uploading..."
              : `${uploadProgress}%`}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-purple-500/20 rounded-full overflow-hidden">
        {uploadProgress === null || isProcessing ? (
          <div className="h-full w-1/3 bg-purple-500 rounded-full animate-[uploadSlide_1.5s_ease-in-out_infinite]" />
        ) : (
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${uploadProgress}%` }}
          />
        )}
      </div>

    </div>

    {/* Security Message */}
    <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mt-1">
      <ShieldCheck size={13} />
      <span>Please do not close this page.</span>
    </div>

  </div>
)}
            </div>
          </div>
               )}
    </>
  );
};

export default memo(Admin);