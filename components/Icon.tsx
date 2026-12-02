import icons from "@/lib/icons.json";

export type IconName = keyof typeof icons;

/** Lucide-iconen (ISC), 18px, stroke 1.5. Paden staan in lib/icons.json. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="i"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
