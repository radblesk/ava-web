import type { ReleaseNotesEntry } from "@/types/releaseNotes";

const githubBase: string =
  "https://raw.githubusercontent.com/radblesk/avaapp-changelog/refs/heads/production";

// Parses an ISO date
function parseReleaseDate(value: string): Date {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid release date: ${value}`);
  }

  return date;
}

// Every release, newest first
export async function fetchReleaseIndex(): Promise<ReleaseNotesEntry[]> {
  const response = await fetch(`${githubBase}/index.json`, {
    // Always fresh, so new releases show up on the first page load
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch release notes index");
  }

  return response.json();
}

// Markdown file of a single release
export function fetchReleaseFile(file: string): Promise<Response> {
  return fetch(`${githubBase}/release-notes/${file}`, {
    next: { revalidate: 300 },
  });
}

export async function fetchReleaseNotes() {
  const releaseNotes = await fetchReleaseIndex();

  return Promise.all(
    releaseNotes.map(async (release) => {
      const response = await fetchReleaseFile(release.file);

      if (!response.ok) {
        throw new Error(`Failed to fetch ${release.file}`);
      }

      return {
        ...release,
        date: parseReleaseDate(release.date),
        releaseNotes: await response.text(),
      };
    }),
  );
}
