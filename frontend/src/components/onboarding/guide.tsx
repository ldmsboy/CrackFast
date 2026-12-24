"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Guide() {
  return (
    <Card className="border-accent/10 bg-card/30 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="font-orbitron text-lg text-muted-foreground">HOW IT WORKS</CardTitle>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="font-orbitron text-sm">1. INPUT HASHES</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                Paste up to 50 hashes into the text area. We support MD5, SHA-1, SHA-256, NTLM, and bcrypt.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger className="font-orbitron text-sm">2. AUTO DETECTION</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                Our system automatically identifies the hash type using pattern matching and length analysis.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger className="font-orbitron text-sm">3. CRACKING ENGINE</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                We check against local dictionaries and external APIs (Hashes.com, etc.) to recover the plaintext.
                </AccordionContent>
            </AccordionItem>
            </Accordion>
        </CardContent>
    </Card>
  )
}
