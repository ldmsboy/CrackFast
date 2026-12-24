"use client"

import * as React from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Scan, Upload } from "lucide-react"

interface InputAreaProps {
  onAnalyze: (hashes: string[]) => void;
  isAnalyzing: boolean;
}

export function InputArea({ onAnalyze, isAnalyzing }: InputAreaProps) {
  const [input, setInput] = React.useState("")

  const handleAnalyze = () => {
    if (!input.trim()) return;
    const hashes = input.split(/[\n,]+/).map(h => h.trim()).filter(h => h.length > 0);
    onAnalyze(hashes);
  }

  return (
    <Card className="w-full border-accent/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-orbitron text-xl text-accent flex items-center gap-2">
           <span className="text-secondary-foreground">01.</span> HASH INPUT
        </CardTitle>
        <CardDescription>
          Paste multiple hashes (one per line or comma separated). Up to 50 supported.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="5d41402abc4b2a76b9719d911017c592..." 
          className="min-h-[200px] font-mono text-sm bg-background/50 border-input focus:border-accent transition-colors resize-y"
          value={input}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInput(e.target.value)}
        />
        <div className="flex justify-between items-center">
             <div className="text-xs text-muted-foreground font-mono">
                {input.split('\n').filter(l => l.trim()).length} lines detected
             </div>
             <Button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing || !input.trim()}
                className="bg-accent text-accent-foreground hover:bg-accent/80 font-bold font-orbitron"
             >
                {isAnalyzing ? "ANALYZING..." : "ANALYZE & CRACK"}
             </Button>
        </div>
      </CardContent>
    </Card>
  )
}
