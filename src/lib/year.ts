import { cacheLife } from "next/cache";

/** Current year, cached so it's safe during prerendering. */
export async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
