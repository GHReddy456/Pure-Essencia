"use client";

import { useEffect, useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Coffee, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Submission {
  _id: string;
  name: string;
  email: string;
  location: string;
  category: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/franchise");
      const data = await res.json();
      if (data.success) {
        setSubmissions(data.data);
      } else {
        throw new Error(data.error || "Failed to fetch");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  return (
    <div className="min-h-screen bg-[#0D1B1E] text-[#F4F1EA] p-8">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#C5A059] rounded-lg flex items-center justify-center">
              <Coffee className="text-[#0D1B1E] w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-tighter">Admin Dashboard</h1>
              <p className="text-sm text-[#F4F1EA]/50">Pure Essencia Franchise Submissions</p>
            </div>
          </div>
          <button 
            onClick={fetchSubmissions}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-8">
            Error: {error}
          </div>
        )}

        <Card className="bg-white/5 border-white/10 text-[#F4F1EA]">
          <CardHeader>
            <CardTitle className="text-xl font-bold uppercase tracking-widest flex items-center justify-between">
              Recent Inquiries
              <Badge variant="outline" className="text-[#C5A059] border-[#C5A059]/30">
                {submissions.length} Total
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-[#C5A059] animate-spin mb-4" />
                <p className="text-[#F4F1EA]/50">Loading submissions...</p>
              </div>
            ) : submissions.length === 0 ? (
              <div className="text-center py-20 text-[#F4F1EA]/30">
                No submissions found yet.
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden border border-white/5">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow className="hover:bg-transparent border-white/5">
                      <TableHead className="text-[#F4F1EA]/50 font-bold uppercase text-xs">Name</TableHead>
                      <TableHead className="text-[#F4F1EA]/50 font-bold uppercase text-xs">Email</TableHead>
                      <TableHead className="text-[#F4F1EA]/50 font-bold uppercase text-xs">Location</TableHead>
                      <TableHead className="text-[#F4F1EA]/50 font-bold uppercase text-xs">Category</TableHead>
                      <TableHead className="text-[#F4F1EA]/50 font-bold uppercase text-xs">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submissions.map((sub) => (
                      <TableRow key={sub._id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                        <TableCell className="font-medium">{sub.name}</TableCell>
                        <TableCell className="text-[#F4F1EA]/70">{sub.email}</TableCell>
                        <TableCell>{sub.location}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-[#C5A059]/10 text-[#C5A059] border-none text-[10px] uppercase">
                            {sub.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-[#F4F1EA]/40">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
