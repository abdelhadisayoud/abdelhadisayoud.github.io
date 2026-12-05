import { existsSync } from "node:fs";
import path from "node:path";

// Runs at build time (static export): lets the site hide a CV button or a
// screenshot whose file hasn't been added to /public yet.
export function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}
