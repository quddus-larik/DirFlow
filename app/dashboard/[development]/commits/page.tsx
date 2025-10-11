// app/repos/[owner]/[repo]/PageClient.tsx
'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Table,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
  TableBody,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  const params = useSearchParams();
  const owner = params.get("owner");
  const repo = params.get("repo");

  const [commits, setCommits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const fetchCommits = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/v1/repos/commits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ owner, repo }),
      });

      if (!response.ok) throw new Error("Failed to fetch commits");

      const data = await response.json();
      setCommits(data.commits || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommits();
  }, []);

  // filter commits by message, sha, or author
  const filteredCommits = commits.filter(
    (commit) =>
      commit.message.toLowerCase().includes(search.toLowerCase()) ||
      commit.sha.toLowerCase().includes(search.toLowerCase()) ||
      commit.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='p-6'>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Insight Commits</h1>
        <p className="text-sm text-muted-foreground">
          Explore commits from your repo {repo}.
        </p>
        <Badge className='font-medium m-0' variant="secondary">
          Total Commits {commits.length}
        </Badge>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 w-full max-w-md">
          <Search className="w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search commits..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
        </div>
      </div>

      <Table>
        <TableCaption>List of recent commits</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>S#</TableHead>
            <TableHead>SHA</TableHead>
            <TableHead>Message</TableHead>
            <TableHead>Author</TableHead>
            <TableHead className='text-right'>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={4}>
                  <Skeleton className="h-6 w-full" />
                </TableCell>
              </TableRow>
            ))
          ) : error ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-red-500">
                {error}
              </TableCell>
            </TableRow>
          ) : filteredCommits.length > 0 ? (
            filteredCommits.map((commit,index) => (
              <TableRow key={commit.sha}>
                <TableCell>{(index < 9)? `0${index+1}` : index+1}</TableCell>
                <TableCell className="font-mono"><Button className='p-0' variant="link" onClick={()=> window.open(`https://github.com/${owner}/${repo}/commit/${commit.sha}`)}>{commit.sha.slice(0, 7)}</Button></TableCell>
                <TableCell>{commit.message}</TableCell>
                <TableCell>{commit.author}</TableCell>
                <TableCell align='right'><Badge variant="secondary" className='font-medium'>{new Date(commit.date).toLocaleString()}</Badge></TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                No commits found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
