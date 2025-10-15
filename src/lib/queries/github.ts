import "server-only";
import { unstable_cache as cache } from "next/cache";
import { ofetch } from "ofetch";

import { SYSTEM_CONFIG } from "~/app";

export async function getGithubStars() {
  if (!SYSTEM_CONFIG.repoStars) {
    return null;
  }
}
