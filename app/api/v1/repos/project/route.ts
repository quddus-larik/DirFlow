import { NextResponse } from "next/server";
import { getGitHubToken } from "@/lib/getGithubToken";
import { getProjectName } from "@/lib/getProjectName";

async function fetchFiles(owner: string, repo: string, token: string, path = ""): Promise<string[]> {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.v3+json" },
  });
  if (!res.ok) return [];
  const items = await res.json();
  let files: string[] = [];
  for (const item of items) {
    if (item.type === "file") files.push(item.path);
    else if (item.type === "dir") files = files.concat(await fetchFiles(owner, repo, token, item.path));
  }
  return files;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const repoName = searchParams.get("repo");
  if (!repoName) return NextResponse.json({ success: false, error: "Missing 'repo' query parameter" }, { status: 400 });

  const tokenRes = await getGitHubToken();
  if (!tokenRes.success) return NextResponse.json({ success: false, error: tokenRes.error }, { status: tokenRes.status });

  const accessToken = tokenRes.token as string;

  try {
    // Step 1: Fetch user repos
    const repoRes = await fetch("https://api.github.com/user/repos?per_page=100", {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/vnd.github.v3+json" },
      cache: "no-store",
    });
    const repos = await repoRes.json();
    const repo = repos.find((r: any) => r.name === repoName);
    if (!repo) return NextResponse.json({ success: false, error: `Repository '${repoName}' not found` }, { status: 404 });

    // Step 2: Fetch all files
    const files = await fetchFiles(repo.owner.login, repo.name, accessToken);

    // Step 3: Fetch package.json if exists
    let packageJson: any;
    if (files.includes("package.json")) {
      const res = await fetch(`https://api.github.com/repos/${repo.owner.login}/${repo.name}/contents/package.json`, {
        headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/vnd.github.v3.raw" },
      });
      if (res.ok) {
        try { packageJson = JSON.parse(await res.text()); } catch {}
      }
    }

    // Step 4: Detect project name
    const projectName = getProjectName(files, packageJson);

    return NextResponse.json({ success: true, repo: repo.name, full_name: repo.full_name, description: repo.description ? repo.description : "none", projectName, files });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
