import { auth, clerkClient } from "@clerk/nextjs/server";

export async function getGitHubToken() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: "User is not authenticated.",
        status: 401,
      };
    }

    // Fetch user OAuth tokens from Clerk
    const client = await clerkClient();
    const { data } = await client.users.getUserOauthAccessToken(
      userId,
      "github" // correct provider key
    );

    if (!data?.length) {
      return {
        success: false,
        error: "No GitHub OAuth token found for this user.",
        status: 400,
      };
    }

    const token = data[0]?.token;
    if (!token) {
      return {
        success: false,
        error: "OAuth token exists but is empty.",
        status: 400,
      };
    }

    return {
      success: true,
      token,
    };
  } catch (err: any) {
    console.error("Error fetching GitHub token:", err);
    return {
      success: false,
      error: "Failed to fetch GitHub token.",
      status: 500,
    };
  }
}
