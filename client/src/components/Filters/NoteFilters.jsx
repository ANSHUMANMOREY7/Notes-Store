import Button from "../Buttons/Button";

const semesters = ["1", "2", "3", "4"];

const NoteFilters = ({
  selectedSemester,
  selectedSubject,
  availableSubjects,
  onSemesterChange,
  onSubjectChange,
}) => {
  return (
    <div className="w-full max-w-4xl mb-8 md:mb-10 flex flex-col md:flex-row gap-3">
      <div className="grid grid-cols-4 gap-3 md:flex-1">
        {semesters.map((semester) => (
          <Button
            key={semester}
            label={`Sem ${semester}`}
            variant="filter"
            className={selectedSemester === semester ? "is-active" : ""}
            onClick={() => onSemesterChange(semester)}
          />
        ))}
      </div>

      <select
        value={selectedSubject}
        onChange={(event) => onSubjectChange(event.target.value)}
        className="md:w-72 px-4 py-3 rounded-xl text-sm font-semibold bg-black/60 border border-purple-500/30 text-white outline-none focus:border-purple-400 transition backdrop-blur-md cursor-pointer"
      >
        <option value="all" className="bg-black text-white">
          All Subjects
        </option>
        {availableSubjects.map((subject) => (
          <option key={subject} value={subject} className="bg-black text-white">
            {subject}
          </option>
        ))}
      </select>
    </div>
  );
};

export default NoteFilters;
