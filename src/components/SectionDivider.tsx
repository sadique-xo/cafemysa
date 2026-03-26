export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2">
      <div className="h-px w-12 bg-secondary/40 sm:w-20" />
      <svg
        className="mx-3 h-3 w-3 text-secondary/60"
        viewBox="0 0 12 12"
        fill="currentColor"
      >
        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" />
      </svg>
      <div className="h-px w-12 bg-secondary/40 sm:w-20" />
    </div>
  );
}
