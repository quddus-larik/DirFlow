"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextShimmer } from "@/components/ui/text-shimmer";
import {
  Bug,
  FolderGit2,
  GitCommitHorizontal,
  GitBranch,
  ArrowUpRight,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface RepoStats {
  commits: number;
  pullRequests: number;
  issues: number;
  branches: number;
}

interface RepoMeta {
  name: string;
  full_name: string;
  description: string;
  visibility: string;
  default_branch: string;
  stars: number;
  forks: number;
  open_issues: number;
  language: string;
}

interface Commit {
  sha: string;
  message: string;
  author: string;
  date: string;
}

interface RepoData {
  success: boolean;
  repo: RepoMeta;
  projectName: string;
  files: string[];
  commits: {
    length: number;
    data: Commit[];
  };
  pullRequests: any[];
  branches: any[];
  issues: any[];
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
          cache: "no-store",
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
      value: repoData.commits.length ?? 0 ,
      subtitle: "Total Commits",
      icon: GitCommitHorizontal,
    },
    {
      title: "Pull Requests",
      value: repoData.pullRequests.length ?? 0,
      subtitle: "Opened PRs",
      icon: FolderGit2,
    },
    {
      title: "Issues",
      value: repoData.issues.length ?? 0,
      subtitle: "Open Issues",
      icon: Bug,
    },
    {
      title: "Branches",
      value: repoData.branches.length ?? 0,
      subtitle: "Active Branches",
      icon: GitBranch,
    },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold flex items-center gap-2">
          {repoData.repo.name}
          <Badge variant="secondary">{repoData.projectName}</Badge>
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          {repoData.repo.description || "No description provided."}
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
      <div className="grid grid-cols-1 grid-rows-1 mt-4">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Code Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full shadow border h-auto bg-muted/40 rounded-sm flex justify-between items-center p-2">
                <div className="h-full">
                  <p className="text-sm">Created a SRS</p>
                  <Badge>4c673e3</Badge>
                </div>
                <p className="text-muted-foreground text-xs">refractor API design</p>
                <Button size={"icon"}><ArrowUpRight/></Button>
              </div>
            </CardContent>

        </Card>
      </div>
    </div>
  );
}
