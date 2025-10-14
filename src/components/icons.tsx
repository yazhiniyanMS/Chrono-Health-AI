import { cn } from "@/lib/utils";

export function AppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.41 12.28C14.15 13.1 12.63 13.5 11.11 13.5C8.26 13.5 6 12.35 6 11.08C6 9.81 8.26 8.5 11.11 8.5C12.63 8.5 14.15 8.9 15.41 9.72"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.59009 11.72C9.85009 10.9 11.3701 10.5 12.8901 10.5C15.7401 10.5 18.0001 11.65 18.0001 12.92C18.0001 14.19 15.7401 15.5 12.8901 15.5C11.3701 15.5 9.85009 15.1 8.59009 14.28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
