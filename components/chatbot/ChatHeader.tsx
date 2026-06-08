import { CloseIcon } from "./icons";

type ChatHeaderProps = {
  onClose: () => void;
};

export default function ChatHeader({ onClose }: ChatHeaderProps) {
  return (
    <div className="flex shrink-0 items-center justify-between px-4 pt-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        Amerck Care AI
      </div>
      <button
        type="button"
        onClick={onClose}
        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-black/6 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
        aria-label="Close chat"
      >
        <CloseIcon />
      </button>
    </div>
  );
}
