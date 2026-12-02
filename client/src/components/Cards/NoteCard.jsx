import "./Cards.css";
import { memo } from "react";
import { BookOpen } from "lucide-react";
import Button from "../Buttons/Button";
import AnimatedIcon from "../Icons/AnimatedIcon";

const NoteCard = ({
  note,
  mode = "student",
  onDownload,
  onDelete,
  deleting = false,
}) => {
  const isAdmin = mode === "admin";

  const unitLabel =
    String(note.unit).toUpperCase() === "QB"
      ? "Question Bank"
      : note.unit
        ? `Unit ${note.unit}`
        : "N/A";

  return (
    <div className="note-card">

      {/* Unit Badge + Book Icon */}
      <div className="flex items-center justify-between gap-3">

        <span className="note-badge">
          {unitLabel}
        </span>

<div className="note-icon">
  <AnimatedIcon
    icon={BookOpen}
    size={24}
    strokeWidth={2}
    className="text-purple-400"
  />
</div>

      </div>

      {/* Subject + Description */}
      <div className="flex flex-col gap-2">

        <h3 className="note-title">
          {note.subject || note.title || "Untitled Note"}
        </h3>

        <p className="note-description">
          {note.description?.trim() || "No description provided."}
        </p>

      </div>

      {/* PDF Information */}
      {(note.pages || note.fileSize) && (
        <p className="note-file-info">
          📄 {note.pages
            ? `${note.pages} ${note.pages === 1 ? "page" : "pages"}`
            : "PDF"}

          {note.fileSize
            ? ` · ${(note.fileSize / (1024 * 1024)).toFixed(1)} MB`
            : ""}
        </p>
      )}

      {/* Card Actions */}
      <div className="note-actions">

        <Button
          label="View"
          variant="primary"
          className="flex-1"
          href={note.path}
          target="_blank"
          rel="noreferrer"
        />

        {isAdmin ? (
          <Button
            label={deleting ? "Deleting…" : "Delete"}
            variant="danger-outline"
            className="flex-1"
            disabled={deleting}
            onClick={() => onDelete(note._id)}
          />
        ) : (
          <Button
            label="Download"
            variant="outline"
            className="flex-1"
            onClick={() =>
              onDownload(note.path, note.filename || "notes.pdf")
            }
          />
        )}

      </div>

    </div>
  );
};

export default memo(NoteCard);