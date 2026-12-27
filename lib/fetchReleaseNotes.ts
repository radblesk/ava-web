const githubBase: string =
  "https://raw.githubusercontent.com/radblesk/avaapp-changelog/refs/heads/production";

interface ReleaseNotesEntry {
  version: string;
  build: number;
  file: string;
  date: string; // ISO date (YYYY-MM-DD)
  type: string;
}

// Parses an ISO date
function parseReleaseDate(value: string): Date {
  const date = new Date(value.replace(/^(\d{2})-(\d{2})-(\d{4})$/, "$3-$2-$1"));

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid release date: ${value}`);
  }

  return date;
}

export async function fetchReleaseNotes() {
  const response = await fetch(`${githubBase}/index.json`, {
    // Always fresh, so new releases show up on the first page load
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch release notes index");
  }

  const releaseNotes: ReleaseNotesEntry[] = await response.json();

  return Promise.all(
    releaseNotes.map(async (release) => {
      const response = await fetch(
        `${githubBase}/release-notes/${release.file}`,
        {
          next: { revalidate: 300 },
        },
      );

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
