"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calculator } from 'lucide-react';

export default function CalculatorPage() {
  const [inputs, setInputs] = useState({
    dau: 1000,
    reads: 50,
    writes: 10,
    storage: 10
  });

  const [total, setTotal] = useState(0);

  useEffect(() => {
    const totalReads = inputs.dau * inputs.reads * 30;
    const totalWrites = inputs.dau * inputs.writes * 30;
    
    // Spark tier free limits
    const freeReads = 50000 * 30;
    const freeWrites = 20000 * 30;
    const freeStorage = 1;

    const paidReads = Math.max(0, totalReads - freeReads);
    const paidWrites = Math.max(0, totalWrites - freeWrites);
    const paidStorage = Math.max(0, inputs.storage - freeStorage);

    // Pricing roughly: $0.06 per 100k reads, $0.18 per 100k writes, $0.18/GB
    const readCost = (paidReads / 100000) * 0.06;
    const writeCost = (paidWrites / 100000) * 0.18;
    const storageCost = paidStorage * 0.18;

    setTotal(Number((readCost + writeCost + storageCost).toFixed(2)));
  }, [inputs]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Calculator className="text-primary" /> Cost Estimator
        </h1>
        <p className="text-lg text-muted-foreground">
          Estimate your monthly Firebase costs based on projected usage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Usage Parameters</CardTitle>
            <CardDescription>Adjust sliders or type values</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Daily Active Users (DAU)</Label>
              <Input 
                type="number" 
                value={inputs.dau} 
                onChange={(e) => setInputs(prev => ({ ...prev, dau: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Avg. Reads per User / Day</Label>
              <Input 
                type="number" 
                value={inputs.reads} 
                onChange={(e) => setInputs(prev => ({ ...prev, reads: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Avg. Writes per User / Day</Label>
              <Input 
                type="number" 
                value={inputs.writes} 
                onChange={(e) => setInputs(prev => ({ ...prev, writes: Number(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Total Storage (GB)</Label>
              <Input 
                type="number" 
                value={inputs.storage} 
                onChange={(e) => setInputs(prev => ({ ...prev, storage: Number(e.target.value) }))}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary text-white border-none shadow-2xl">
            <CardHeader>
              <CardTitle>Estimated Monthly Total</CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8">
              <div className="text-6xl font-black mb-2">${total}</div>
              <p className="text-white/70">Based on Blaze Plan pricing</p>
            </CardContent>
          </Card>

          <Card className="bg-muted border-none">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Pricing Logic</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <div className="flex justify-between">
                <span>Firestore Reads</span>
                <span className="font-semibold">$0.06 per 100k</span>
              </div>
              <div className="flex justify-between">
                <span>Firestore Writes</span>
                <span className="font-semibold">$0.18 per 100k</span>
              </div>
              <div className="flex justify-between">
                <span>Firestore Storage</span>
                <span className="font-semibold">$0.18 per GB</span>
              </div>
              <div className="pt-4 mt-4 border-t border-muted-foreground/20 italic">
                * Note: This is an estimation. Real-world costs include networking, function execution time, and free tier offsets.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}