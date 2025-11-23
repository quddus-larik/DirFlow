export async function getAllFiles(owner: string, repo: string, token: string, path = ""): Promise<string[]> {
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github.v3+json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const files: string[] = [];

  for (const item of data) {
    if (item.type === "file") {
      files.push(item.path);
    } else if (item.type === "dir") {
      // Recursively fetch subfolder
      const subFiles = await getAllFiles(owner, repo, token, item.path);
      files.push(...subFiles);
    }
  }

  return files;
}
