"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Brain, ShieldCheck, Code, Loader2, Sparkles } from 'lucide-react';
import { getConceptualExplanation } from '@/ai/flows/conceptual-explanation-flow';
import { securityRuleSuggestion } from '@/ai/flows/security-rule-suggestion';
import { generateCodeSnippet } from '@/ai/flows/code-snippet-generation';
import { useToast } from '@/hooks/use-toast';

export default function AIHelperPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const [explainQuery, setExplainQuery] = useState('');
  const [rulesData, setRulesData] = useState({ structure: '', access: '' });
  const [codeQuery, setCodeQuery] = useState({ task: '', lang: 'JavaScript' });

  const handleExplain = async () => {
    if (!explainQuery) return;
    setLoading(true);
    try {
      const response = await getConceptualExplanation({ question: explainQuery });
      setResult({ type: 'explain', content: response });
    } catch (e) {
      toast({ title: "Error", description: "Failed to get explanation", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleRules = async () => {
    if (!rulesData.structure || !rulesData.access) return;
    setLoading(true);
    try {
      const response = await securityRuleSuggestion({
        dataStructureDescription: rulesData.structure,
        accessRequirementsDescription: rulesData.access
      });
      setResult({ type: 'rules', ...response });
    } catch (e) {
      toast({ title: "Error", description: "Failed to generate rules", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleCode = async () => {
    if (!codeQuery.task) return;
    setLoading(true);
    try {
      const response = await generateCodeSnippet({
        taskDescription: codeQuery.task,
        language: codeQuery.lang
      });
      setResult({ type: 'code', content: response });
    } catch (e) {
      toast({ title: "Error", description: "Failed to generate code", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
      <div className="text-center mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Sparkles className="text-accent" /> Firebase AI Helper
        </h1>
        <p className="text-base md:text-lg text-muted-foreground">
          Powered by Gemini, our assistant helps you understand concepts, secure your data, and write boilerplate code.
        </p>
      </div>

      <Tabs defaultValue="explain" className="space-y-6 md:space-y-8">
        <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-muted rounded-2xl">
          <TabsTrigger value="explain" className="rounded-xl py-2.5 sm:py-3 data-[state=active]:bg-card text-xs sm:text-sm">
            <Brain className="mr-1 sm:mr-2 h-4 w-4 hidden xs:block" /> <span className="xs:inline">Explain</span>
          </TabsTrigger>
          <TabsTrigger value="rules" className="rounded-xl py-2.5 sm:py-3 data-[state=active]:bg-card text-xs sm:text-sm">
            <ShieldCheck className="mr-1 sm:mr-2 h-4 w-4 hidden xs:block" /> <span className="xs:inline">Rules</span>
          </TabsTrigger>
          <TabsTrigger value="code" className="rounded-xl py-2.5 sm:py-3 data-[state=active]:bg-card text-xs sm:text-sm">
            <Code className="mr-1 sm:mr-2 h-4 w-4 hidden xs:block" /> <span className="xs:inline">Code</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="explain" className="animate-in fade-in zoom-in duration-300">
          <Card className="border-none shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">What can I explain?</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Ask about Firestore, Auth, Functions, or any other Firebase service.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  placeholder="e.g. How does Firestore's realtime listener work?" 
                  value={explainQuery}
                  onChange={(e) => setExplainQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleExplain()}
                  className="rounded-xl"
                />
                <Button onClick={handleExplain} disabled={loading} className="rounded-xl w-full sm:w-auto shrink-0">
                  {loading ? <Loader2 className="animate-spin" /> : 'Ask Gemini'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="animate-in fade-in zoom-in duration-300">
          <Card className="border-none shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Rule Generator</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Describe your data structure and who should access it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Data Structure</label>
                <Textarea 
                  placeholder="e.g. A collection of 'posts' with fields 'authorId', 'title', 'content'."
                  value={rulesData.structure}
                  onChange={(e) => setRulesData(prev => ({ ...prev, structure: e.target.value }))}
                  className="rounded-xl min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Access Requirements</label>
                <Textarea 
                  placeholder="e.g. Anyone can read posts, but only the authorId can edit their own post."
                  value={rulesData.access}
                  onChange={(e) => setRulesData(prev => ({ ...prev, access: e.target.value }))}
                  className="rounded-xl min-h-[100px]"
                />
              </div>
              <Button onClick={handleRules} disabled={loading} className="w-full rounded-xl">
                {loading ? <Loader2 className="animate-spin mr-2" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                Generate Rules
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="code" className="animate-in fade-in zoom-in duration-300">
          <Card className="border-none shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Code Snippets</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Generate boilerplate for common Firebase tasks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-4">
                <Input 
                  placeholder="e.g. Upload a file to Storage" 
                  value={codeQuery.task}
                  onChange={(e) => setCodeQuery(prev => ({ ...prev, task: e.target.value }))}
                  className="rounded-xl"
                />
                <div className="flex flex-col sm:flex-row gap-2">
                  <select 
                    className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    value={codeQuery.lang}
                    onChange={(e) => setCodeQuery(prev => ({ ...prev, lang: e.target.value }))}
                  >
                    <option>JavaScript</option>
                    <option>TypeScript</option>
                    <option>Python</option>
                    <option>Swift</option>
                    <option>Kotlin</option>
                  </select>
                  <Button onClick={handleCode} disabled={loading} className="rounded-xl w-full">
                    {loading ? <Loader2 className="animate-spin" /> : <Code className="mr-2 h-4 w-4" />}
                    Generate Snippet
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Results Display */}
      {result && (
        <div className="mt-8 md:mt-12 animate-in fade-in slide-in-from-bottom duration-500">
          <Card className="border-accent/20 bg-accent/5 rounded-3xl overflow-hidden">
            <CardHeader className="bg-accent/10 border-b border-accent/20">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-accent" /> AI Response
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 prose dark:prose-invert max-w-none">
              {result.type === 'explain' && (
                <div className="whitespace-pre-wrap text-sm sm:text-base">{result.content}</div>
              )}
              {result.type === 'rules' && (
                <div className="space-y-6">
                  <div className="bg-card p-4 rounded-2xl font-code text-xs sm:text-sm overflow-x-auto border">
                    <pre>{result.suggestedRules}</pre>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-sm sm:text-base">Explanation:</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{result.explanation}</p>
                  </div>
                </div>
              )}
              {result.type === 'code' && (
                <div className="bg-card p-4 rounded-2xl font-code text-xs sm:text-sm overflow-x-auto border">
                  <pre>{result.content}</pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}