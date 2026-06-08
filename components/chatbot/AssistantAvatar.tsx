import { AMERCK_LOGO_SRC } from "@/lib/constants";

const sizeClasses = {
  sm: "h-6 w-6",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  xl: "h-24 w-24",
} as const;

type AssistantAvatarProps = {
  size?: keyof typeof sizeClasses;
  className?: string;
  alt?: string;
};

export default function AssistantAvatar({
  size,
  className = "",
  alt = "",
}: AssistantAvatarProps) {
  const dimensionClass = size ? sizeClasses[size] : "";

  return (
    <img
      src={AMERCK_LOGO_SRC}
      alt={alt}
      className={`shrink-0 rounded-full object-cover shadow-sm ${dimensionClass} ${className}`.trim()}
    />
  );
}
