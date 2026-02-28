
"use client";

import { ROADMAP_STEPS } from '@/lib/firebase-data';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useMemo } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { useFirebase } from '@/firebase/provider';
import { doc, setDoc } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Loader2, Lock } from 'lucide-react';

export default function RoadmapPage() {
  const { toast } = useToast();
  const { user, loading: authLoading } = useUser();
  const { db } = useFirebase();
  
  const userDocRef = useMemo(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile, loading: docLoading } = useDoc<any>(userDocRef);

  const [localCompleted, setLocalCompleted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (profile?.completedTasks) {
      setLocalCompleted(profile.completedTasks);
    }
  }, [profile]);

  const toggleTask = (taskId: string, checked: boolean) => {
    if (!user || !db) {
      toast({ 
        title: "Sign in required", 
        description: "Login to save your progress permanently.",
        variant: "destructive"
      });
      return;
    }

    const newCompleted = { ...localCompleted, [taskId]: checked };
    setLocalCompleted(newCompleted);

    // Mutation
    const userRef = doc(db, 'users', user.uid);
    setDoc(userRef, { completedTasks: newCompleted }, { merge: true })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: { completedTasks: newCompleted }
        });
        errorEmitter.emit('permission-error', permissionError);
      });

    // Check completion
    const totalTasks = ROADMAP_STEPS.reduce((acc, step) => acc + step.tasks.length, 0);
    const currentlyCompleted = Object.values(newCompleted).filter(Boolean).length;
    
    if (currentlyCompleted === totalTasks) {
      toast({
        title: "🎉 Congratulations HERO!",
        description: "You've completed every step on the roadmap!",
      });
    }
  };

  if (authLoading || docLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-4">Zero to Hero Roadmap</h1>
        <p className="text-lg text-muted-foreground">
          {user ? `Welcome back, ${user.displayName || 'Hero'}. Track your progress toward certification.` : 'Follow this path to become a certified Firebase expert. Track your progress as you learn!'}
        </p>
      </div>

      {!user && (
        <Card className="mb-12 border-accent/20 bg-accent/5 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Lock className="text-accent" />
            <p className="text-sm font-medium">Log in to save your progress to the Cloud.</p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {ROADMAP_STEPS.map((step, idx) => (
          <Card key={idx} className={`relative pt-8 shadow-lg border-2 ${idx === 0 ? 'border-orange-200' : idx === ROADMAP_STEPS.length - 1 ? 'border-secondary/30' : 'border-muted'}`}>
            <div className="absolute -top-6 left-6 text-5xl font-black text-muted-foreground/10 select-none">
              {step.number}
            </div>
            <CardHeader className="text-center">
              <div className="text-4xl mb-4">{step.icon}</div>
              <CardTitle className="text-2xl">{step.level}</CardTitle>
              <CardDescription>{step.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                {step.tasks.map((task, tIdx) => {
                  const taskId = `${idx}-${tIdx}`;
                  return (
                    <div key={tIdx} className="flex items-center space-x-3">
                      <Checkbox 
                        id={taskId} 
                        checked={localCompleted[taskId] || false} 
                        onCheckedChange={(checked) => toggleTask(taskId, !!checked)}
                      />
                      <label 
                        htmlFor={taskId}
                        className={`text-sm font-medium leading-none cursor-pointer transition-colors ${localCompleted[taskId] ? 'text-muted-foreground line-through' : ''}`}
                      >
                        {task}
                      </label>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
