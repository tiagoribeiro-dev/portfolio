import { palettes, tileDataUri } from "@/lib/azulejo";

const light = tileDataUri(palettes.light);
const dark = tileDataUri(palettes.dark);

// Full-width strip of tiles, the one decorative element on the page.
export function AzulejoBand() {
  const base =
    "h-[96px] w-full bg-center bg-repeat [background-size:64px] sm:h-[160px] sm:[background-size:80px]";
  return (
    <div aria-hidden="true" className="border-b border-rule">
      <div className={`${base} dark:hidden`} style={{ backgroundImage: `url("${light}")` }} />
      <div className={`${base} hidden dark:block`} style={{ backgroundImage: `url("${dark}")` }} />
    </div>
  );
}
