"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableHeader,
  TableCell,
  TableRow,
  TableCaption,
  TableHead,
} from "@/components/ui/table";
import { ArrowUpRight, BugOff, PencilRuler, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@clerk/nextjs";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

// Define repo type for safety
type Repo = {
  id: number;
  name: string;
  private: boolean;
  default_branch: string;
  language: string | null;
  owner: {
    login: string
  }
};

function Page() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const { user } = useUser();
  const { toast } = useToast();
  const router = useRouter();

  // Fetch repos
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/repos");
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to fetch repos");
        }

        setRepos(data.data);
        setFilteredRepos(data.data);
      } catch (err: any) {
        setError(err.message);
        toast({
          title: "Error",
          description: "Unable to fetch repositories. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [toast]);

  // Search filter
  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    setFilteredRepos(
      repos.filter((repo) => repo.name.toLowerCase().includes(lowerSearch))
    );
  }, [search, repos]);

  // Fetch commits handler
  async function fetchCommits(owner: string | null | undefined, repo: string) {
    if (!owner) return;
    try {
      const response = await fetch("/api/v1/repos/commits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner, repo, per_page: "30", page: "1" }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to fetch commits");

      toast({
        title: "Commits Loaded",
        description: `Fetched ${data.commits.length} commits for ${repo}`,
      });
      console.log(data.commits);
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not fetch commits.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Your Repositories</h1>
        <p className="text-sm text-muted-foreground">
          Manage repositories from your connected GitHub account.
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 w-full max-w-md">
          <Search className="w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search repository..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableCaption>List of your repositories</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Visibility</TableHead>
            <TableHead>Branch</TableHead>
            <TableHead className="text-right">Language</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            // Skeleton Loader
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={5}>
                  <Skeleton className="h-6 w-full" />
                </TableCell>
              </TableRow>
            ))
          ) : error ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-red-500">
                {error}
              </TableCell>
            </TableRow>
          ) : filteredRepos.length > 0 ? (
            filteredRepos.map((itm) => (
              <TableRow key={itm.id}>
                <TableCell className="font-medium">{itm.name}</TableCell>
                <TableCell>{itm.private ? "Private" : "Public"}</TableCell>
                <TableCell>{itm.default_branch}</TableCell>
                <TableCell className="text-right">
                  {itm.language ?? "—"}
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={() => router.push(`/dashboard/${itm.name}/commits?owner=${itm.owner.login}&repo=${itm.name}`)}
                        variant="outline"
                        size="icon"
                      >
                        <PencilRuler className="w-4 h-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Insight Commits</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon">
                        <BugOff className="w-4 h-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Scan Issues</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon" onClick={() => router.push(`/dashboard/${user?.username}/repos/explore?owner=${user?.username}&repo=${itm.name}`)}>
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Explore Repo</TooltipContent>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                No repositories found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default Page;
