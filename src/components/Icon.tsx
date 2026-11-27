/** One drawn icon set for the site: 1.75 stroke, 1em box, inherits color. */
type Dir = "up" | "down" | "left" | "right" | "up-right";

const paths: Record<Dir, string> = {
  right: "M5 12h14M13 6l6 6-6 6",
  left: "M19 12H5M11 6l-6 6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  up: "M12 19V5M6 11l6-6 6 6",
  "up-right": "M7 17L17 7M8 7h9v9",
};

export function Arrow({ dir, className }: { dir: Dir; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className ?? ""}`}
    >
      <path d={paths[dir]} />
    </svg>
  );
}
