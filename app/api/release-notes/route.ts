import { NextRequest, NextResponse } from "next/server";
import { validateAuthorization } from "@/lib/validation";
import type { ReleaseNotesEntry } from "@/types/releaseNotes";

const githubBase: string =
  "https://raw.githubusercontent.com/radblesk/avaapp-changelog/refs/heads/production";

export async function GET(request: NextRequest) {
  // Validate if request was made from Ava app with a valid bearer token
  if (!validateAuthorization(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Read request parameters
  const params = request.nextUrl.searchParams;
  let version = params.get("version");
  let build = params.get("build");

  // Fetch and return the release notes from GitHub
  try {
    // Fill in missing parameters from the newest matching release in the index
    if (!version || !build) {
      const indexResponse = await fetch(`${githubBase}/index.json`, {
        cache: "no-store",
      });

      if (!indexResponse.ok) {
        throw new Error("Failed to fetch release notes index");
      }

      const releases: ReleaseNotesEntry[] = await indexResponse.json();
      const latest = releases.find(
        (release) =>
          (!version || release.version === version) &&
          (!build || String(release.build) === build),
      );

      if (!latest) {
        return NextResponse.json(
          { error: "No release notes found" },
          { status: 404 },
        );
      }

      version = latest.version;
      build = String(latest.build);
    }

    // Construct version key (e.g., 1.0-4) and final path to release notes file on GitHub
    const versionKey = `${version}-${build}`;
    const finalPath: string = `${githubBase}/release-notes/${versionKey}.md`;

    if (!/^\d+\.\d+(?:\.\d+)?-\d+$/.test(versionKey)) {
      return NextResponse.json({ error: "Invalid version" }, { status: 400 });
    }

    const response = await fetch(`${finalPath}`, { next: { revalidate: 300 } });

    if (response.status === 404) {
      return NextResponse.json(
        { error: "Release notes for this version was not found" },
        { status: 404 },
      );
    }

    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const releaseNotes = await response.text();

    return NextResponse.json({
      version: version,
      build: build,
      notes: releaseNotes,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch release notes" },
      { status: 502 },
    );
  }
}
