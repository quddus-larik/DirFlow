"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileCode2, AppWindow, Bug } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export default function Page() {
  const { user } = useUser();
  const [UserData,setUserData] = useState({
    projects: 14,
    Issuses: 1200,
    Active_Repo: 32
  })
  

  // useEffect(() => {
  //   (async () => {
  //     try {
  //       const res = await fetch("/api/v1/repos");
  //       const data = await res.json();

  //       if (!res.ok) {
  //         throw new Error(data.error || "Failed to fetch repos");
  //       }

  //       setUserData(data.repositories || []);
  //     } catch (err: any) {
  //     } finally {

  //     }
  //   })();
  // }, []); // ✅ run only once on mount

  return (
    <main className="w-full h-full p-6">
      {/* Greeting */}
      <h1 className="font-poppins text-3xl font-medium mb-8">
        Welcome, <span className="font-semibold">{user?.firstName}</span>
      </h1>

      {/* Full Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Small Stats */}
        <Card className="col-span-12 md:col-span-4 hover:shadow-md transition">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Projects</CardTitle>
            <FileCode2 size={28} className="text-gray-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{UserData.projects}</p>
            <p className="text-sm text-gray-500">Active Repositories</p>
          </CardContent>
        </Card>

        <Card className="col-span-12 md:col-span-4 hover:shadow-md transition">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Applications</CardTitle>
            <AppWindow size={28} className="text-gray-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{UserData.Active_Repo}</p>
            <p className="text-sm text-gray-500">Deployed Apps</p>
          </CardContent>
        </Card>

        <Card className="col-span-12 md:col-span-4 hover:shadow-md transition">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Issues</CardTitle>
            <Bug size={28} className="text-gray-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{UserData.Issuses}</p>
            <p className="text-sm text-gray-500">Open Tickets</p>
          </CardContent>
        </Card>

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
