"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileCode2, AppWindow, Bug, GitCommitHorizontal, FolderGit2 } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export default function Page() {
  type UserStats = {
    projects: number;
    issues: number;
    commits: number;
  };
  const { user } = useUser();
  const [UserData, setUserData] = useState<UserStats>({
    projects: 14,
    issues: 1200,
    commits: 32
  })


  useEffect(() => {
  (async () => {
    try {
      const res = await fetch("/api/v1/repos");
      const data = await res.json();
      console.log("Repos response:", { status: res.status, data });

      const commitRes = await fetch("api/v1/repos/commits");
      const commitData = await commitRes.json();
      console.log("Commits response:", { status: commitRes.status, commitData });

      if (!res.ok && !commitRes.ok) {
        throw new Error(data.error || "Failed to fetch repos & commits");
      }
      console.log("Commit data:", commitData.data);

      setUserData(prev => {
        console.log("Updating state with:", {
          projects: data.data.length + 1,
          issues: data.data?.issues ?? 0,
          commits: 0,
        });
        return {
          ...prev,
          projects: data.data.length + 1,
          issues: data.data?.issues ?? 0,
          commits: 0,
        };
      });
    } catch (err: any) {
      console.error("Error fetching repos:", err.message, err);
    }
  })();
}, []);

  const stats = [
    { title: "Projects", value: UserData.projects, subtitle: "Active Repositories", icon: FolderGit2 },
    { title: "Commits", value: UserData.commits, subtitle: "Total Counts", icon: GitCommitHorizontal },
    { title: "Issues", value: UserData.issues, subtitle: "Open Tickets", icon: Bug },
  ];

  return (
    <main className="w-full h-full p-6">
      {/* Greeting */}
      <h1 className="font-poppins text-3xl font-medium mb-8">
        Welcome, <span className="font-semibold">{user?.firstName}</span>
      </h1>

      {/* Full Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="col-span-12 md:col-span-4 hover:shadow-md transition">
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


        {/* Full-Width Analytics Section */}
        <Card className="col-span-12 hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-lg">Activity Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56 flex items-center justify-center text-gray-400">
              {/* Replace with chart or graph later */}
              <span>Chart / Analytics Component</span>
            </div>
          </CardContent>
        </Card>

        {/* Two Split Sections */}
        <Card className="col-span-12 md:col-span-6 hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-lg">Recent Commits</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>✔ Fixed login bug</li>
              <li>📦 Added payment integration</li>
              <li>🚀 Deployed new API version</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="col-span-12 md:col-span-6 hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-lg">Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>👩 Sarah Johnson</li>
              <li>👨 David Lee</li>
              <li>👩 Maria Gomez</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
