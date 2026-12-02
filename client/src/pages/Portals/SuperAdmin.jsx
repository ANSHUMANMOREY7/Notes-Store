import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import PageLayout from "../../components/Layout/PageLayout";
import PageHeader from "../../components/Layout/PageHeader";
import {ShieldCheck,ShieldAlert,Users,UserCheck,UserRoundClock,UserPlus,UserRoundX} from "lucide-react";
import AnimatedIcon from "../../components/Icons/AnimatedIcon";
import MobileLoader from "../../components/Loader/MobileLoader";
import Button from "../../components/Buttons/Button";
import PanelCard from "../../components/Cards/PanelCard";

const API_URL = import.meta.env.VITE_API_URL;

const SuperAdmin = () => {
  const token = sessionStorage.getItem("adminToken");
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [fetchError, setFetchError] = useState(false);
const [email, setEmail] = useState("");
const [authorizing, setAuthorizing] = useState(false);
const [revokingId, setRevokingId] = useState(null);
  // Fetch authorized faculty
useEffect(() => {
  const fetchFaculty = async () => {
    if (!token) return;

    const startTime = Date.now();
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const minimumLoadingTime = isMobile ? 1500 : 0;

    try {
      const res = await axios.get(
        `${API_URL}/api/super-admin/faculty`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!Array.isArray(res.data)) {
        throw new Error("Invalid faculty response");
      }

      setFaculty(res.data);

    } catch (error) {
      if (
        error.response?.status === 403 ||
        error.response?.status === 401
      ) {
        setAccessDenied(true);
        toast.error("Access denied");
      } else {
        setFetchError(true);
        toast.error("Failed to fetch faculty");
      }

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

  fetchFaculty();
}, [token]);
  // Authorize new faculty
const handleAuthorize = async (e) => {
  e.preventDefault();

  if (authorizing) return;

  setAuthorizing(true);

  try {
    const res = await axios.post(
      `${API_URL}/api/super-admin/faculty`,
      {
        email: email.trim().toLowerCase(),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setFaculty((prev) => [res.data.faculty, ...prev]);

    toast.success("Faculty authorized successfully!");

    setEmail("");

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to authorize faculty"
    );
  } finally {
    setAuthorizing(false);
  }
};

  if (!token) return <Navigate to="/admin-login" replace />;

  const confirmRevoke = (id) => {
  toast.custom(
    (t) => (
      <div className="bg-[#1a1717] text-white border border-white/10 rounded-2xl p-5 shadow-2xl w-[360px] max-w-[90vw]">

        <div className="flex items-start gap-3 mb-5">

          <div className="bg-red-500/10 p-3 rounded-full">
            <ShieldAlert className="w-6 h-6 text-red-400" />
          </div>

          <div>
            <h3 className="font-bold text-base mb-1">
              Revoke Faculty Access?
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              This faculty member will no longer be able
              to access the Admin Portal.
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
    label="Revoke Access"
    variant="solid-red"
    className="flex-1"
    onClick={() => {
      toast.remove(t.id);
      handleRevoke(id);
    }}
  />

</div>
      </div>
    ),
    {
      id: "revoke-confirmation",
      duration: Infinity,
      position: "top-center",
    }
  );
};
  // Revoke faculty access
const handleRevoke = async (id) => {
  if (revokingId) return;

  setRevokingId(id);

  try {
    await axios.delete(
      `${API_URL}/api/super-admin/faculty/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setFaculty((prev) =>
      prev.filter((staff) => staff._id !== id)
    );

    toast.success("Faculty access revoked successfully!");

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to revoke faculty access"
    );
  } finally {
    setRevokingId(null);
  }
};

  if (accessDenied) return <Navigate to="/admin" replace />;

return (
  <PageLayout centered={false}>

{/* Mobile Loading Animation */}
{loading && (
  <MobileLoader
    title="Loading Faculty"
    description="Fetching authorized faculty..."
    icon={ShieldCheck}
  />
)}

<div
  className={`w-full max-w-7xl px-0 md:px-10 font-[font1] text-white ${
    loading ? "invisible md:visible" : ""
  }`}
>
  <PageHeader
    title="Super Admin Panel"
    description="Manage faculty authorization and access permissions."
  />

{/* Faculty Statistics */}
{!loading && !fetchError && !accessDenied && (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

    {/* Total Faculty */}
    <PanelCard className="p-8 panel-purple">
      <p className="text-purple-400 text-sm font-bold uppercase tracking-widest mb-2">
        Total Faculty
      </p>

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-5xl font-black">
          {faculty.length}
        </h3>

        <div className="w-14 h-14 shrink-0 rounded-full bg-purple-500/10 flex items-center justify-center">
          <AnimatedIcon
            icon={Users}
            size={28}
            strokeWidth={1.5}
            className="text-purple-400"
          />
        </div>
      </div>
    </PanelCard>

    {/* Registered Faculty */}
    <PanelCard className="p-8 panel-green">
      <p className="text-green-400 text-sm font-bold uppercase tracking-widest mb-2">
        Registered Faculty
      </p>

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-5xl font-black">
          {faculty.filter((staff) => staff.registered).length}
        </h3>

        <div className="w-14 h-14 shrink-0 rounded-full bg-green-500/10 flex items-center justify-center">
          <AnimatedIcon
            icon={UserCheck}
            size={28}
            strokeWidth={1.5}
            className="text-green-400"
          />
        </div>
      </div>
    </PanelCard>

    {/* Pending Faculty */}
    <PanelCard className="p-8 panel-amber">
      <p className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-2">
        Pending Faculty
      </p>

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-5xl font-black">
          {faculty.filter((staff) => !staff.registered).length}
        </h3>

        <div className="w-14 h-14 shrink-0 rounded-full bg-amber-500/10 flex items-center justify-center">
          <AnimatedIcon
            icon={UserRoundClock}
            size={28}
            strokeWidth={1.5}
            className="text-amber-400"
          />
        </div>
      </div>
    </PanelCard>

  </div>
)}
{/* Authorize Faculty */}
{!loading && !fetchError && !accessDenied && (
  <PanelCard className="p-8 mb-10">

<div className="flex items-center gap-3 mb-2">

  <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-500/10 flex items-center justify-center">
    <AnimatedIcon
      icon={UserPlus}
      size={24}
      strokeWidth={1.5}
      className="text-amber-400"
    />
  </div>

  <h2 className="text-2xl font-bold">
    Authorize Faculty
  </h2>

</div>

    <p className="text-gray-400 text-sm mb-6">
      Add a faculty email address to grant registration access.
    </p>

    <form
      onSubmit={handleAuthorize}
      className="flex flex-col md:flex-row gap-4"
    >
      <input
        type="email"
        placeholder="Enter faculty email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 min-w-0 bg-white/5 border border-white/10 px-5 py-3 rounded-xl outline-none focus:border-amber-500 transition"
      />

<Button
  label={authorizing ? "Authorizing..." : "Authorize Faculty"}
  variant="solid-amber"
  className="px-8"
  type="submit"
  disabled={authorizing}
/>

    </form>
  </PanelCard>
)}
{loading ? (
<div className="hidden md:block animate-pulse">

  {/* Statistics Skeleton */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
    {[1, 2, 3].map((item) => (
      <PanelCard key={item} className="p-8">
        <div className="h-4 w-36 bg-white/10 rounded mb-4" />
        <div className="h-12 w-16 bg-white/10 rounded-lg" />
      </PanelCard>
    ))}
  </div>

  {/* Authorization Form Skeleton */}
  <PanelCard className="p-8 mb-10">
    <div className="h-7 w-48 bg-white/10 rounded mb-3" />
    <div className="h-4 w-3/4 bg-white/10 rounded mb-6" />

    <div className="flex flex-col md:flex-row gap-4">
      <div className="h-12 flex-1 bg-white/10 rounded-xl" />
      <div className="h-12 w-full md:w-48 bg-white/10 rounded-2xl" />
    </div>
  </PanelCard>

  {/* Faculty List Skeleton */}
  {[1, 2].map((item) => (
    <PanelCard
      key={item}
      className="p-6 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div className="flex-1">
        <div className="h-5 w-full max-w-xs bg-white/10 rounded mb-3" />
        <div className="h-6 w-24 bg-white/10 rounded-full" />
      </div>

      <div className="h-12 w-full md:w-40 bg-white/10 rounded-xl" />
    </PanelCard>
  ))}

</div>
) : fetchError ? (
            <p>Unable to load faculty. Please refresh the page.</p>
          ) : faculty.length === 0 ? (
            <p>No authorized faculty found.</p>
          ) : (
           faculty.map((staff) => (
<PanelCard
  key={staff._id}
  className="p-6 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
>
    <div className="min-w-0">
      <p className="text-lg font-bold break-all">
        {staff.email}
      </p>

      <span
        className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${
          staff.registered
            ? "bg-green-500/15 text-green-400"
            : "bg-amber-500/15 text-amber-400"
        }`}
      >
        {staff.registered ? "Registered" : "Pending"}
      </span>
      {staff.isSuperAdmin && (
  <span className="inline-block ml-2 mt-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400">
    Super Admin
  </span>
)}
    </div>

{staff.isSuperAdmin ? (
<div className="w-full md:w-[200px] h-[50px] shrink-0 flex items-center justify-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl font-bold">
    <AnimatedIcon
  icon={ShieldCheck}
  size={20}
  strokeWidth={2}
/>
    Protected
  </div>
) : (
<Button
  label={
    <span className="flex items-center justify-center gap-2">
      <AnimatedIcon
  icon={UserRoundX}
  size={20}
  strokeWidth={2}
/>
      {revokingId === staff._id
        ? "Revoking..."
        : "Revoke Access"}
    </span>
  }
  variant="revoke"
  className="w-full md:w-[200px] h-[50px] shrink-0"
  disabled={revokingId !== null}
  onClick={() => confirmRevoke(staff._id)}
/>
)}
  </PanelCard>
))
                   )}
        </div>
    </PageLayout>
  );
};

export default SuperAdmin;