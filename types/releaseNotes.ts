export type ReleaseNotesEntry = {
  version: string;
  build: number;
  file: string;
  date: string; // ISO date (YYYY-MM-DD)
  type: string;
};
