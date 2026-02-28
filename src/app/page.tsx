
"use client";

import Link from 'next/link';
import { Rocket, Compass, Code, ChartLine, CheckCircle2, Crown, Zap, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useUser } from '@/firebase/auth/use-user';
import { useFirebase } from '@/firebase/provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useMemo } from 'react';
import { ROADMAP_STEPS } from '@/lib/firebase-data';

export default function Home() {
  const { user } = useUser();
  const { db } = useFirebase();

  const userDocRef = useMemo(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile } = useDoc<any>(userDocRef);

  const stats = useMemo(() => {
    const totalTasks = ROADMAP_STEPS.reduce((acc, step) => acc + step.tasks.length, 0);
    const completedTasks = profile?.completedTasks || {};
    const completedCount = Object.values(completedTasks).filter(Boolean).length;
    const percentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    return {
      percentage,
      completedCount,
      totalTasks,
      beginnerDone: Object.keys(completedTasks).filter(k => k.startsWith('0-')).length,
      intermediateDone: Object.keys(completedTasks).filter(k => k.startsWith('1-')).length,
      advancedDone: Object.keys(completedTasks).filter(k => k.startsWith('2-')).length,
    };
  }, [profile]);

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 md:py-32 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 animate-in fade-in slide-in-from-top duration-1000 leading-tight">
            From <span className="text-secondary">Zero</span> to <span className="text-secondary">Hero</span> with Firebase
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto px-4">
            Master Google's Backend-as-a-Service platform. Build scalable apps without managing servers. Your complete guide to technical mastery.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 px-6 sm:px-0">
            <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 text-lg px-8 py-6 h-auto w-full sm:w-auto rounded-2xl font-bold" asChild>
              <Link href="/roadmap">
                <Rocket className="mr-2 h-5 w-5" /> Start from Zero
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto w-full sm:w-auto rounded-2xl font-bold" asChild>
              <Link href="/services">
                <Compass className="mr-2 h-5 w-5" /> Explore Services
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Progress Overview */}
      <div className="container mx-auto px-4 -mt-16">
        <Card className="shadow-2xl border-none card-radius">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                <ChartLine className="text-primary h-5 w-5 sm:h-6 sm:w-6" /> Your Progress
              </CardTitle>
              <CardDescription className="hidden sm:block">Track your journey to mastery</CardDescription>
            </div>
            <div className="text-right">
              <span className="text-xl sm:text-2xl font-bold text-primary">{stats.percentage}%</span>
              <p className="text-[10px] sm:text-xs text-muted-foreground">Completion</p>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={stats.percentage} className="h-3 mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-2xl">
                <CheckCircle2 className="text-green-500 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div>
                  <p className="font-bold text-sm sm:text-base">Beginner</p>
                  <p className="text-xs text-muted-foreground">{stats.beginnerDone}/{ROADMAP_STEPS[0].tasks.length} done</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted rounded-2xl">
                <Zap className="text-blue-500 w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div>
                  <p className="font-bold text-sm sm:text-base">Intermediate</p>
                  <p className="text-xs text-muted-foreground">{stats.intermediateDone}/{ROADMAP_STEPS[1].tasks.length} done</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted rounded-2xl">
                <Crown className="text-secondary w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div>
                  <p className="font-bold text-sm sm:text-base">Advanced</p>
                  <p className="text-xs text-muted-foreground">{stats.advancedDone}/{ROADMAP_STEPS[2].tasks.length} done</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured AI Section */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="bg-accent/10 rounded-[2.5rem] p-6 md:p-12 border border-accent/20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              AI Powered
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">Confused by Firebase? <br className="hidden md:block" />Ask our AI Helper.</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
              Get instant conceptual explanations, security rule suggestions, and code snippets generated specifically for your needs.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 w-full sm:w-auto rounded-2xl" asChild>
                <Link href="/ai-helper">Get AI Help <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md">
            <div className="bg-card rounded-[2.5rem] shadow-xl p-6 border space-y-4">
              <div className="flex items-center gap-2 border-b pb-4">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-sm">Gemini AI Assistant</span>
              </div>
              <div className="bg-muted p-4 rounded-2xl text-xs sm:text-sm italic">
                "What's the difference between Firestore and Realtime Database?"
              </div>
              <div className="bg-accent/10 p-4 rounded-2xl text-xs sm:text-sm">
                Firestore is a document-oriented database with advanced querying, whereas Realtime Database is a large JSON tree...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tools Grid */}
      <section className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 md:mb-12">Essential Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Link href="/services" className="group">
            <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg card-radius">
              <CardHeader>
                <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500 mb-2" />
                <CardTitle className="text-lg sm:text-xl">Explore Services</CardTitle>
                <CardDescription>Deep dive into 20+ services.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/calculator" className="group">
            <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg card-radius">
              <CardHeader>
                <ChartLine className="w-8 h-8 sm:w-10 sm:h-10 text-green-500 mb-2" />
                <CardTitle className="text-lg sm:text-xl">Cost Estimator</CardTitle>
                <CardDescription>Plan your budget effectively.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/quiz" className="group">
            <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg card-radius">
              <CardHeader>
                <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-secondary mb-2" />
                <CardTitle className="text-lg sm:text-xl">Skills Quiz</CardTitle>
                <CardDescription>Test your Firebase knowledge.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/playground" className="group">
            <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg card-radius">
              <CardHeader>
                <Code className="w-8 h-8 sm:w-10 sm:h-10 text-purple-500 mb-2" />
                <CardTitle className="text-lg sm:text-xl">Playground</CardTitle>
                <CardDescription>Experiment in the browser.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 pt-12">
        <div className="bg-primary rounded-[2.5rem] p-8 md:p-12 text-center text-white space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Ready to build something great?</h2>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
            Join millions of developers. From zero to production in minutes.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 w-full sm:w-auto rounded-2xl font-bold" asChild>
            <a href="https://console.firebase.google.com" target="_blank">
              <ExternalLink className="mr-2 h-5 w-5" /> Go to Console
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
