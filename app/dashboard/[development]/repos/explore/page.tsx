"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextShimmer } from "@/components/ui/text-shimmer";
import {
  Bug,
  FolderGit2,
  GitCommitHorizontal,
  GitBranch,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface RepoStats {
  commits: number;
  pullRequests: number;
  issues: number;
  branches: number;
}

interface RepoData {
  repo: string;
  full_name: string;
  description: string;
  projectName: string;
  stats: RepoStats;
}

export default function Page() {
  const searchParams = useSearchParams();
  const repoName = searchParams.get("repo");

  const [repoData, setRepoData] = useState<RepoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!repoName) return;

    const fetchRepo = async () => {
      try {
        const res = await fetch(`/api/v1/repos/project?repo=${repoName}`, {
          cache: "force-cache",
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load repo");

        setRepoData(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepo();
  }, [repoName]);

  if (loading) {
    return (
      <div className="p-24 grid place-content-center">
        <TextShimmer className="font-mono text-sm">
          Loading repository insights...
        </TextShimmer>
      </div>
    );
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!repoData) return null;

  const stats = [
    {
      title: "Commits",
      value: repoData.stats.commits || 0,
      subtitle: "Total Commits",
      icon: GitCommitHorizontal,
    },
    {
      title: "Pull Requests",
      value: repoData.stats.pullRequests || 0,
      subtitle: "Opened PRs",
      icon: FolderGit2,
    },
    {
      title: "Issues",
      value: repoData.stats.issues || 0,
      subtitle: "Open Issues",
      icon: Bug,
    },
    {
      title: "Branches",
      value: repoData.stats.branches || 0,
      subtitle: "Active Branches",
      icon: GitBranch,
    },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold flex items-center gap-2">
          {repoData.repo}
          <Badge variant="secondary">{repoData.projectName}</Badge>
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          {repoData.description || "No description provided."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-12 gap-6">
        {stats.map((stat, i) => (
          <Card
            key={i}
            className="col-span-12 md:col-span-3 hover:shadow-md transition"
          >
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">{stat.title}</CardTitle>
              <stat.icon size={26} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">
                {stat.subtitle}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
