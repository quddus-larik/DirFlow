import { NextResponse } from "next/server";
import { getGitHubToken } from "@/lib/getGithubToken";

export async function GET() {
  const tokenRes = await getGitHubToken();

  if (!tokenRes.success) {
    return NextResponse.json(
      { success: false, error: tokenRes.error },
      { status: tokenRes.status }
    );
  }

  const accessToken = tokenRes.token;

  try {
    const response = await fetch(
      "https://api.github.com/user/repos?per_page=100&sort=updated",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github.v3+json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: "Failed to fetch repositories" },
        { status: response.status }
      );
    }

    const repos = await response.json();

    return NextResponse.json({
      success: true,
      count: repos.length,
      data: repos,
    });
  } catch (err: any) {
    console.error("Error:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
