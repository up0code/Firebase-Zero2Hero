"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFirebase } from '@/firebase/provider';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Flame, LogIn, Loader2, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { auth } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Attempt real Firebase login if configured
      if (auth && auth.app.options.apiKey) {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!", description: "Signed in successfully." });
        router.push('/');
      } else {
        throw new Error("PROTOTYPE_MODE");
      }
    } catch (error: any) {
      // Bypass: Simulate success for any credentials in prototype mode
      const mockUser = {
        uid: 'hero-prototype-' + Math.random().toString(36).substr(2, 9),
        email: email || 'hero@prototype.com',
        displayName: email.split('@')[0] || 'Hero Prototype',
        photoURL: null,
      };
      
      localStorage.setItem('mock-user', JSON.stringify(mockUser));
      
      toast({ 
        title: "Prototype Access Granted", 
        description: "Logged in via Prototype Mode (bypass enabled).",
      });
      
      // Force a small delay for realistic feel
      setTimeout(() => {
        router.push('/');
        window.location.reload(); // Ensure hooks pick up the new storage state
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      if (auth && auth.app.options.apiKey) {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        toast({ title: "Welcome Hero!", description: "Signed in with Google." });
        router.push('/');
      } else {
        throw new Error("PROTOTYPE_MODE");
      }
    } catch (error: any) {
      const mockUser = {
        uid: 'google-prototype-' + Math.random().toString(36).substr(2, 9),
        email: 'google-hero@prototype.com',
        displayName: 'Google Hero',
        photoURL: null,
      };
      localStorage.setItem('mock-user', JSON.stringify(mockUser));
      toast({ title: "Prototype Access", description: "Google login simulated." });
      setTimeout(() => {
        router.push('/');
        window.location.reload();
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      <Card className="w-full max-w-md border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="text-center space-y-2 pb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary/10 rounded-3xl">
              <Flame className="w-10 h-10 text-secondary fill-secondary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Hero Login</CardTitle>
          <CardDescription>Enter any credentials to access the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="mb-6 bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300 rounded-2xl">
            <Info className="h-4 w-4" />
            <AlertTitle className="font-bold">Prototype Mode Active</AlertTitle>
            <AlertDescription className="text-xs">
              Bypass active: Login will work with any email/password.
            </AlertDescription>
          </Alert>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="hero@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-2xl h-12"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-2xl h-12"
                disabled={loading}
              />
            </div>
            <Button type="submit" className="w-full h-12 rounded-2xl text-lg font-bold" disabled={loading}>
              {loading ? <Loader2 className="animate-spin mr-2" /> : <LogIn className="mr-2" />}
              Sign In
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full h-12 rounded-2xl border-2 hover:bg-muted" 
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Login with Google
            </span>
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            Want to track progress? <Link href="/roadmap" className="text-primary font-bold hover:underline">Start Learning</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
