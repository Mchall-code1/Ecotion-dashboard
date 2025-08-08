
import React, { useMemo, useState } from "react";
import logo from "@/assets/ecotion-logo.png";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Download, LineChart as LineChartIcon, Search, Filter as FilterX } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const monthlyDonations2025 = MONTHS.map((m, i) => ({ month: m, donations: [35,42,50,64,71,80,92,105,117,123,129,140][i] }));
const sdgAllocation = [ { name: "SDG 13 Climate", value: 42 }, { name: "SDG 6 Clean Water", value: 18 }, { name: "SDG 15 Life on Land", value: 14 } ];

export default function EcotionImpactDashboard() {
  const [year, setYear] = useState("2025");
  return (
    <div className="min-h-screen w-full">
      <div className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <img src={logo} alt="Ecotion logo" className="h-8 w-auto" />
          <h1 className="text-xl font-semibold flex-1">Ecotion – Impact Dashboard</h1>
          <div className="flex items-center gap-2">
            <span className="text-sm">År</span>
            <select value={year} onChange={(e)=>setYear(e.target.value)} className="input">
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
            <Button><Download className="w-4 h-4"/> Ladda ner</Button>
          </div>
        </div>
      </div>
      <main className="max-w-7xl mx-auto p-4 grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Donationer över tid</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyDonations2025}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="donations" stroke="#1cb5e0" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Fördelning per SDG</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={sdgAllocation} dataKey="value" nameKey="name" outerRadius={70}>
                  {sdgAllocation.map((_,i)=>(<Cell key={i} fill={["#22c55e","#3b82f6","#facc15"][i%3]} />))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
