"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface HashResult {
    hash: string;
    type: string;
    plaintext: string | null;
    source: string;
    time: string;
}

interface ResultsTableProps {
    results: HashResult[];
}

export function ResultsTable({ results }: ResultsTableProps) {
  return (
    <Card className="w-full border-accent/20 bg-card/50 backdrop-blur-sm h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-orbitron text-xl text-accent flex items-center gap-2">
           <span className="text-secondary-foreground">02.</span> ANALYSIS RESULTS
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px] font-orbitron text-accent/80">HASH</TableHead>
              <TableHead className="font-orbitron text-accent/80">TYPE</TableHead>
              <TableHead className="font-orbitron text-accent/80">PLAINTEXT</TableHead>
              <TableHead className="font-orbitron text-accent/80">SOURCE</TableHead>
              <TableHead className="text-right font-orbitron text-accent/80">TIME</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.length === 0 ? (
                 <TableRow>
                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                        Awaiting input data...
                    </TableCell>
                </TableRow>
            ) : (
                results.map((res, i) => (
                <TableRow key={i} className="font-mono text-xs hover:bg-accent/5">
                    <TableCell className="font-medium truncate max-w-[200px]" title={res.hash}>{res.hash}</TableCell>
                    <TableCell><Badge variant="outline" className="border-accent/40 text-accent">{res.type}</Badge></TableCell>
                    <TableCell className={res.plaintext ? "text-green-400 font-bold" : "text-muted-foreground"}>
                        {res.plaintext || "N/A"}
                    </TableCell>
                    <TableCell>{res.source}</TableCell>
                    <TableCell className="text-right">{res.time}</TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
