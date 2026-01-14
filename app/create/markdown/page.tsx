"use client";

import { Button } from "@/components/ui/button";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function Page() {
  const [Repos, setRepos] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/repos");
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to fetch repos");
        }

        setRepos(data.data);
      } catch (err: any) {
        console.error(err.message);
      }
    })();
  });
  return (
    <div className="px-5 flex flex-col items-center justify-center h-auto w-full">
      <div className="w-1/2 bg-foreground/10 rounded-lg p-1">
        <Input
          className="w-full bg-stone-50"
          type="text"
          placeholder="Paste your public repo url"
        />
        <div className="w-full flex justify-between items-center mt-2">
          <div>
            <Select>
              <SelectTrigger className="bg-muted">deepsee-v3</SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                <SelectItem value="gemini-3.5">gemini-3.5</SelectItem>
                <SelectItem value="deepseek-r1">deepseek-r1</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Select>
              <SelectTrigger className="bg-muted">
                summerize features
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o">SRS</SelectItem>
                <SelectItem value="gemini-3.5">Description</SelectItem>
                <SelectItem value="deepseek-r1">Highlight bugs</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <ArrowUpRight />
              Generate
            </Button>
          </div>
        </div>
      </div>
      <span className="text-sm text-stone-950 my-4">OR</span>
      <div className="grid grid-cols-4">
        {Repos.map((itm, idx) => (
          <div>{itm.name}</div>
        ))}
      </div>
    </div>
  );
}
