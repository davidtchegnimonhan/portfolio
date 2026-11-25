import "server-only";
import { LINKS, type ProjectCardData } from "@/content/data";
import type { SiteDocument } from "@/content/cms-documents";

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  fork: boolean;
  archived: boolean;
  visibility: string;
  topics: string[];
  language: string | null;
};

function isRepository(value: unknown): value is GitHubRepository {
  if (typeof value !== "object" || value === null) return false;
  const repo = value as Record<string, unknown>;
  return (
    typeof repo.id === "number" &&
    typeof repo.name === "string" &&
    typeof repo.full_name === "string" &&
    typeof repo.html_url === "string" &&
    (typeof repo.homepage === "string" || repo.homepage === null) &&
    (typeof repo.description === "string" || repo.description === null) &&
    typeof repo.fork === "boolean" &&
    typeof repo.archived === "boolean" &&
    repo.visibility === "public" &&
    Array.isArray(repo.topics) &&
    repo.topics.every((topic) => typeof topic === "string") &&
    (typeof repo.language === "string" || repo.language === null)
  );
}

function safeHomepage(value: string | null) {
  if (!value || value.length > 2048) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function getPublicRepositories() {
  const profile = new URL(LINKS.github);
  const username = profile.pathname.split("/").filter(Boolean)[0];
  if (!username) return [];

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "portfolio-onepage",
        },
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!response.ok) {
      console.warn(`[github] Repository sync unavailable: HTTP ${response.status}`);
      return [];
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      console.warn("[github] Repository sync returned an unexpected response.");
      return [];
    }

    return data.filter(
      (repo): repo is GitHubRepository =>
        isRepository(repo) && !repo.fork && !repo.archived && repo.topics.includes("portfolio"),
    );
  } catch (error) {
    console.warn("[github] Unable to refresh public repositories:", error);
    return [];
  }
}

export async function getPortfolioProjects(projects: readonly SiteDocument["projects"][number][]): Promise<ProjectCardData[]> {
  const repositories = await getPublicRepositories();
  const bySlug = new Map(repositories.map((repo) => [slug(repo.name), repo]));
  const represented = new Set<number>();

  const curated = projects.map((project): ProjectCardData => {
    const linkedRepo =
      "href" in project
        ? repositories.find((repo) => repo.html_url.toLowerCase() === project.href.toLowerCase())
        : undefined;
    const repo = linkedRepo ?? bySlug.get(slug(project.id)) ?? bySlug.get(slug(project.title));
    if (repo) represented.add(repo.id);
    return {
      ...project,
      githubUrl: repo?.html_url ?? ("href" in project ? project.href : undefined),
      deploymentUrl: repo ? safeHomepage(repo.homepage) : undefined,
    };
  });

  const synced = repositories
    .filter((repo) => !represented.has(repo.id))
    .map(
      (repo): ProjectCardData => ({
        id: `github-${repo.id}`,
        title: repo.name,
        category: "personal",
        stack: repo.language ? [repo.language] : [],
        visual: "platform",
        href: repo.html_url,
        githubUrl: repo.html_url,
        deploymentUrl: safeHomepage(repo.homepage),
        description: repo.description?.trim().slice(0, 500) || undefined,
      }),
    );

  return [...curated, ...synced];
}
