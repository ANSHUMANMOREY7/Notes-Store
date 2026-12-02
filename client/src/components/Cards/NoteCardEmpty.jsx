import { memo } from "react";
import { BookOpen } from "lucide-react";
import Button from "../Buttons/Button";
import "./Cards.css";
import AnimatedIcon from "../Icons/AnimatedIcon";

const NoteCardEmpty = ({ hasNotes, onReset }) => {
  return (
    <div className="note-card note-card-empty">

      {/* Badge + Book Icon */}
      <div className="flex items-center justify-between gap-3">

        <span className="note-badge-empty">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
          Study Materials
        </span>

<div className="note-icon-empty">
  <AnimatedIcon
    icon={BookOpen}
    size={24}
    strokeWidth={2}
    className="text-red-400"
  />
</div>

      </div>

      {/* Heading + Description */}
      <div className="flex flex-col gap-2">

        <h3 className="note-title">
          {hasNotes ? "No Notes Found" : "No Notes Available"}
        </h3>

        <p className="note-description">
          {hasNotes
            ? "No study materials match your selected filters. Try another semester or subject."
            : "No study materials have been uploaded yet."}
        </p>

      </div>

      {/* Reset Filters */}
      {hasNotes && (
        <Button
          label="View All Notes"
          variant="primary"
          className="w-full mt-auto"
          onClick={onReset}
        />
      )}

    </div>
  );
};

export default memo(NoteCardEmpty);