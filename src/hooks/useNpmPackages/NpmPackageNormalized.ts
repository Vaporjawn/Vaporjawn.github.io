export interface NpmPackageNormalized {
  name: string;
  version: string;
  description: string;
  publishedAt?: string;
  homepage?: string;
  repository?: string;
  npmUrl?: string;
  weeklyDownloads?: number; // optional enrichment
  keywords: string[];
}
