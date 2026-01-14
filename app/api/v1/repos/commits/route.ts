// app/api/repo-commits/route.ts
import { NextResponse } from "next/server";
import { getGitHubToken } from "@/lib/getGithubToken";

export async function POST(request: Request) {
  const { owner, repo, per_page = "30", page = "1" } = await request.json();

  if (!owner || !repo) {
    return NextResponse.json(
      { error: "Missing owner or repo in request body" },
      { status: 400 }
    );
  }

  // Get reusable GitHub token
  const tokenRes = await getGitHubToken();

  if (!tokenRes.success) {
    return NextResponse.json(
      { error: tokenRes.error },
      { status: tokenRes.status }
    );
  }

  const accessToken = tokenRes.token;

  try {
    const url = `https://api.github.com/repos/${owner}/${repo}/commits?per_page=${per_page}&page=${page}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
      cache: "force-cache",
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: `GitHub API error: ${response.status} ${response.statusText}`,
        },
        { status: response.status }
      );
    }

    const commits = await response.json();

    const formatted = commits.map((commit: any) => ({
      sha: commit.sha,
      message: commit.commit?.message,
      author: commit.commit?.author?.name,
      date: commit.commit?.author?.date,
    }));

    return NextResponse.json({ success: true, commits: formatted });
  } catch (err: any) {
    console.error("Fetch error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
