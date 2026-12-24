"use client"

import * as React from "react"
import { InputArea } from "@/components/dashboard/input-area"
import { ResultsTable, HashResult } from "@/components/dashboard/results-table"
import { detectHashType } from "@/lib/hash-detector"
import { ModeToggle } from "@/components/mode-toggle"
import { Guide } from "@/components/onboarding/guide"

// Mock fetch to backend
async function crackHashes(hashes: string[]): Promise<HashResult[]> {
    const response = await fetch('http://localhost:8000/api/crack', { // In real app use env var
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ hashes }),
    });
    if (!response.ok) {
        // Fallback or error
        console.error("Backend error");
        return hashes.map(h => ({ hash: h, type: 'Error', plaintext: null, source: 'API Error', time: '0s' }));
    }
    const data = await response.json();
    return data.results.map((r: any) => ({
        hash: r.hash,
        type: 'Unknown', // Backend might return type?
        plaintext: r.plaintext,
        source: r.source,
        time: r.time_taken
    })); 
}

export default function Home() {
  const [results, setResults] = React.useState<HashResult[]>([])
  const [isAnalyzing, setIsAnalyzing] = React.useState(false)

  const handleAnalyze = async (hashes: string[]) => {
    setIsAnalyzing(true);
    
    // 1. Local Detection
    const detected = hashes.map(h => {
        const info = detectHashType(h);
        return {
            hash: h,
            type: info.type,
            plaintext: null,
            source: 'Local Analysis',
            time: '0ms'
        } as HashResult;
    });
    setResults(detected); // Show detected immediately

    // 2. Mock Backend Call (or real one if running)
    try {
        // We update results as backend returns
        // For phase 1, we just replace with backend results or merge
        const cracked = await crackHashes(hashes);
        
        // Merge detected types with cracked results
        const merged = cracked.map(c => {
           const local = detected.find(d => d.hash === c.hash);
           return { ...c, type: local ? local.type : 'Unknown' };
        });
        
        setResults(merged);
    } catch (e) {
        console.error("Analysis failed", e);
    } finally {
        setIsAnalyzing(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground p-4 md:p-8 flex flex-col gap-6">
      <header className="flex justify-between items-center border-b border-border pb-4">
        <div>
            <h1 className="font-orbitron text-3xl md:text-5xl font-bold bg-gradient-to-r from-accent to-emerald-400 bg-clip-text text-transparent">
                CyberIA HashRefinery
            </h1>
            <p className="text-muted-foreground font-mono mt-1 text-sm md:text-base">
                Advanced Recovery & Analysis System v1.0
            </p>
        </div>
        <ModeToggle />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Left Col: Input */}
        <div className="lg:col-span-1">
            <InputArea onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
            
            {/* Usage Stats or secondary panels could go here */}
            <div className="mt-6 flex flex-col gap-6">
                <div className="p-4 border border-accent/20 rounded-lg bg-accent/5 backdrop-blur-sm">
                    <h3 className="font-orbitron text-accent text-sm mb-2">SYSTEM STATUS</h3>
                    <div className="flex justify-between text-xs font-mono text-muted-foreground">
                        <span>BACKEND:</span>
                        <span className="text-green-400">ONLINE</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono text-muted-foreground mt-1">
                        <span>WORKERS:</span>
                        <span className="text-accent">4 ACTIVE</span>
                    </div>
                </div>
                
                <Guide />
            </div>
        </div>

        {/* Right Col: Results */}
        <div className="lg:col-span-2 h-full min-h-[500px]">
            <ResultsTable results={results} />
        </div>
      </div>
    </main>
  );
}
