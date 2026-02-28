"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Terminal, Play, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function PlaygroundPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState(['> Waiting for query execution...']);
  const { toast } = useToast();

  const codeSnippet = `// Initialize Firebase
const db = firebase.firestore();

// Get realtime updates
db.collection('users')
  .where('age', '>', 18)
  .onSnapshot((snapshot) => {
    snapshot.forEach(doc => {
      console.log(doc.data());
    });
  });`;

  const runCode = () => {
    setIsRunning(true);
    setOutput(['> Executing Firestore query...']);
    
    setTimeout(() => {
      setOutput(prev => [...prev, '> Connection established with US-EAST-1']);
    }, 500);

    setTimeout(() => {
      setOutput(prev => [
        ...prev, 
        '> Querying collection "users" where age > 18...',
        '> Success: Found 3 documents.',
        '{ id: "user_1", name: "Alice", age: 25 }',
        '{ id: "user_4", name: "Charlie", age: 32 }',
        '{ id: "user_9", name: "Diana", age: 21 }',
        '> ✅ Listening for realtime updates...'
      ]);
      setIsRunning(false);
    }, 1500);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Terminal className="text-primary" /> Live Playground
        </h1>
        <p className="text-lg text-muted-foreground">
          Try Firebase directly in your browser. No local setup required.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-[#1e1e2f] text-white border-none shadow-xl overflow-hidden">
          <CardHeader className="bg-[#2d2d44] border-b border-white/10 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-sm uppercase tracking-widest text-white/60">main.js</CardTitle>
            </div>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white" onClick={copyCode}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <pre className="p-6 font-code text-sm leading-relaxed text-blue-300 overflow-x-auto">
              {codeSnippet}
            </pre>
          </CardContent>
          <div className="p-4 bg-[#2d2d44] border-t border-white/10 flex justify-end">
            <Button onClick={runCode} disabled={isRunning} className="bg-secondary text-primary font-bold hover:bg-secondary/90">
              {isRunning ? 'Running...' : <><Play className="mr-2 h-4 w-4" /> Run Demo</>}
            </Button>
          </div>
        </Card>

        <Card className="bg-[#0f111a] text-green-400 border-none shadow-xl font-code">
          <CardHeader className="border-b border-white/5">
            <CardTitle className="text-xs text-white/40 uppercase tracking-widest">Output Console</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[400px] overflow-y-auto">
            <div className="space-y-2">
              {output.map((line, idx) => (
                <div key={idx} className={line.startsWith('>') ? 'text-blue-400' : 'pl-4 text-green-300'}>
                  {line}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>This is a simulated environment. To use real Firebase, click "Go to Firebase Console" in the footer.</p>
      </div>
    </div>
  );
}