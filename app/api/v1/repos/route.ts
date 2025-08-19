import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId?.length) {
    return NextResponse.json(
      { success: false, error: "You are not authenticated" },
      { status: 401 }
    );
  }

  try {
    // Get GitHub OAuth token for this user
    const client = await clerkClient()
    const { data } = await client.users.getUserOauthAccessToken(
      userId,
      "oauth_github" // ✅ sometimes provider key is "oauth_github" not just "github"
    );

    if (!data?.length) {
      return NextResponse.json(
        { success: false, error: "No GitHub OAuth token found" },
        { status: 400 }
      );
    }

    const accessToken = data[0]?.token;
    if (!accessToken) {
      return NextResponse.json(
        { success: false, error: "Access token missing" },
        { status: 400 }
      );
    }

    // Get all public repositories but, also zaroorat hai private ki....
    const response = await fetch(
      "https://api.github.com/user/repos?per_page=100&sort=updated",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github.v3+json",
        },
        // avoid kerta hoo caching issues se farakh Next.js
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("GitHub API error:", response.status, response.statusText);
      return NextResponse.json(
        { success: false, error: "Failed to fetch repositories from GitHub" },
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
    console.error("Server error fetching repos:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
