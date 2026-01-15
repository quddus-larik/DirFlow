import { NextResponse } from "next/server";
import { getGitHubToken } from "@/lib/getGithubToken";
import { getProjectName } from "@/lib/getProjectName";

async function fetchFiles(
  owner: string,
  repo: string,
  token: string,
  path = ""
): Promise<string[]> {
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
      },
    }
  );

  if (!res.ok) return [];

  const items = await res.json();
  let files: string[] = [];

  for (const item of items) {
    if (item.type === "file") files.push(item.path);
    else if (item.type === "dir") {
      files = files.concat(await fetchFiles(owner, repo, token, item.path));
    }
  }
  return files;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const repoName = searchParams.get("repo");

  if (!repoName) {
    return NextResponse.json(
      { success: false, error: "Missing 'repo' query parameter" },
      { status: 400 }
    );
  }

  const tokenRes = await getGitHubToken();
  if (!tokenRes.success) {
    return NextResponse.json(
      { success: false, error: tokenRes.error },
      { status: tokenRes.status }
    );
  }

  const token = tokenRes.token as string;

  try {
    // FInd the Repos
    const repoRes = await fetch(
      "https://api.github.com/user/repos?per_page=100",
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );

    const repos = await repoRes.json();
    const repo = repos.find((r: any) => r.name === repoName);

    if (!repo) {
      return NextResponse.json(
        { success: false, error: "Repository not found" },
        { status: 404 }
      );
    }

    const owner = repo.owner.login;

    // Parallel fetch for speed
    const [files, commitsRes, prsRes, branchesRes, issuesRes] =
      await Promise.all([
        fetchFiles(owner, repo.name, token),
        fetch(
          `https://api.github.com/repos/${owner}/${repo.name}/commits?per_page=30`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        ),
        fetch(
          `https://api.github.com/repos/${owner}/${repo.name}/pulls?state=all&per_page=30`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        ),
        fetch(`https://api.github.com/repos/${owner}/${repo.name}/branches`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(
          `https://api.github.com/repos/${owner}/${repo.name}/issues?state=all&per_page=30`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        ),
      ]);

    const commitsJson = await commitsRes.json();

    const commits = Array.isArray(commitsJson)
      ? commitsJson.map((c: any) => ({
          sha: c.sha,
          message: c.commit?.message ?? "",
          author: c.commit?.author?.name ?? "unknown",
          date: c.commit?.author?.date ?? null,
        }))
      : [];

    const pullRequests = (await prsRes.json()).map((pr: any) => ({
      id: pr.id,
      title: pr.title,
      state: pr.state,
      author: pr.user.login,
      created_at: pr.created_at,
    }));

    const branches = (await branchesRes.json()).map((b: any) => ({
      name: b.name,
      sha: b.commit.sha,
    }));

    const issues = (await issuesRes.json())
      .filter((i: any) => !i.pull_request)
      .map((i: any) => ({
        id: i.id,
        title: i.title,
        state: i.state,
        author: i.user.login,
        created_at: i.created_at,
      }));

    /** 3️⃣ package.json → project name */
    let packageJson: any;
    if (files.includes("package.json")) {
      const pkgRes = await fetch(
        `https://api.github.com/repos/${owner}/${repo.name}/contents/package.json`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github.v3.raw",
          },
        }
      );
      if (pkgRes.ok) {
        try {
          packageJson = JSON.parse(await pkgRes.text());
        } catch {}
      }
    }

    const projectName = getProjectName(files, packageJson);

    // Final response
    return NextResponse.json({
      success: true,
      repo: {
        name: repo.name,
        full_name: repo.full_name,
        description: repo.description ?? "none",
        visibility: repo.private ? "private" : "public",
        default_branch: repo.default_branch,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        open_issues: repo.open_issues_count,
        language: repo.language,
      },
      projectName,
      files,
      commits: { length: commits.length ?? 0, data: commits },
      pullRequests: { data: pullRequests, length: pullRequests.length },
      branches: { data: branches, length: branches.length },
      issues: { data: issues, length: issues.length },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
