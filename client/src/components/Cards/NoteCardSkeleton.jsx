import "./Cards.css";

const NoteCardSkeleton = () => {
  return (
    <div className="note-card note-card-skeleton">

      {/* Badge + Book Icon */}
      <div className="flex items-center justify-between">
        <div className="w-28 h-8 bg-purple-400/20 rounded-full" />
        <div className="w-12 h-12 bg-purple-400/10 rounded-full" />
      </div>

      {/* Subject */}
      <div className="w-3/4 h-7 bg-white/10 rounded-lg" />

      {/* Description */}
      <div className="flex flex-col gap-3">
        <div className="w-full h-3 bg-white/10 rounded" />
        <div className="w-4/5 h-3 bg-white/10 rounded" />
      </div>

      {/* PDF Information */}
      <div className="w-1/2 h-3 bg-white/10 rounded" />

      {/* Buttons */}
      <div className="note-actions">
        <div className="flex-1 h-12 bg-white/10 rounded-2xl" />
        <div className="flex-1 h-12 bg-white/10 rounded-2xl" />
      </div>

    </div>
  );
};

export default NoteCardSkeleton;