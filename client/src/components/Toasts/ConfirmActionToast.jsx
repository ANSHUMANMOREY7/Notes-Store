import Button from "../Buttons/Button";

const ConfirmActionToast = ({
  icon,
  title,
  description,
  actionLabel,
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="bg-[#1a1717] text-white border border-white/10 rounded-2xl p-5 shadow-2xl w-[360px] max-w-[90vw]">
      <div className="flex items-start gap-3 mb-5">
        <div className="bg-red-500/10 p-3 rounded-full">{icon}</div>

        <div>
          <h3 className="font-bold text-base mb-1">{title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          label="Cancel"
          variant="secondary-outline"
          className="flex-1"
          onClick={onCancel}
        />
        <Button
          label={actionLabel}
          variant="solid-red"
          className="flex-1"
          onClick={onConfirm}
        />
      </div>
    </div>
  );
};

export default ConfirmActionToast;
