"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextShimmer } from "@/components/ui/text-shimmer";
import { Bug,  FileWarning, FolderGit2, GitCommitHorizontal,  LibraryBig, LibrarySquare, } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { title } from "process";
import { useEffect, useState } from "react";

interface RepoData {
  repo: string;
  full_name: string;
  description: string;
  projectName: string;
  files?: string[]; // mark files as optional
}

export default function Page() {
  const searchParams = useSearchParams();
  const repoName = searchParams.get("repo");

  const [repoData, setRepoData] = useState<RepoData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!repoName) {
      alert("not at proper path!");
    }
    const fetchRepoFiles = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/v1/repos/project?repo=${repoName}`, { cache: "force-cache" });
        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to fetch repo");
        } else {
          setRepoData(data);
        }
      } catch (err: any) {
        setError(err.message || "Internal error");
      } finally {
        setLoading(false);
      }
    };

    fetchRepoFiles();
  }, [repoName]);

  const stats = [
    { title: "Commits", value: 12, subtitle: "Active Repositories", icon: FolderGit2 },
    { title: "Pull Request", value: 17, subtitle: "Total Counts", icon: GitCommitHorizontal },
    { title: "Issues", value: 214, subtitle: "Open Tickets", icon: Bug },
  ];

  const details = [
    { title: "Dependencies", items: [], subtitle: "Libraries and Utilities", icon: LibraryBig, value: 129 },
    { title: "Old Dependencies", items: [], subtitle: "Old Version Libraries", icon: LibrarySquare, value: 34 },
    { title: "Velnurebilities", items: [], subtitle: "Secret Files or Codes", icon: FileWarning, value: "$3,009" }
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold flex items-center gap-2">
          {repoName}
          {repoData?.projectName ? <Badge>{repoData.projectName}</Badge> : <TextShimmer duration={0.5} className="font-mono text-xs">Detecting Tech...</TextShimmer>}
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          {repoData?.description}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Section 1: Stats Cards */}
        {stats.map((stat, i) => (
          // These cards span 4 columns on medium screens and up, 12 columns on mobile
          <Card key={`stat-${i}`} className="col-span-12 md:col-span-4 hover:shadow-md transition">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{stat.title}</CardTitle>
              <stat.icon size={28} className="text-gray-600" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.subtitle}</p>
            </CardContent>
          </Card>
        ))}

        <p className="mt-1 text-xl font-bold col-span-12">Internals Deps</p>

        {/* Section 2: Details Cards */}
        {details.map((stat, i) => (
          <Card key={`detail-${i}`} className="col-span-12 md:col-span-4 hover:shadow-md transition">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{stat.title}</CardTitle>
              <stat.icon size={28} className="text-gray-600" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">{stat?.value}</p>
              <p className="text-sm text-gray-500">{stat?.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        {loading && (
          <div className="p-32 w-full rounded-lg bg-muted-foreground/10 grid place-content-center mt-2">
            <TextShimmer duration={0.6} className="font-mono text-sm font-bold">
              Finding the Repo Content...
            </TextShimmer>
          </div>
        )}
        {error && <p className="text-red-500">{error}</p>}
        {/* {repoData?.files?.length ? (
          <ul className="mt-4 list-disc list-inside">
            {repoData.files.map((file) => (
              <li key={file}>{file}</li>
            ))}
          </ul>
        ) : (
          !loading && <p>No files found in this repository.</p>
        )} */}
      </div>
    </div>
  );
}
