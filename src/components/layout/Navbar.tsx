
"use client";

import Link from 'next/link';
import { Flame, Moon, Sun, Menu, Search, LogIn, User as UserIcon, LogOut, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect, useRef, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase/auth/use-user';
import { useFirebase } from '@/firebase/provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { ROADMAP_STEPS } from '@/lib/firebase-data';

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const { toast } = useToast();
  const { user } = useUser();
  const { auth, db } = useFirebase();

  const userDocRef = useMemo(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile } = useDoc<any>(userDocRef);

  const completionPercentage = useMemo(() => {
    if (!profile?.completedTasks) return 0;
    const totalTasks = ROADMAP_STEPS.reduce((acc, step) => acc + step.tasks.length, 0);
    const completedCount = Object.values(profile.completedTasks).filter(Boolean).length;
    return Math.round((completedCount / totalTasks) * 100);
  }, [profile]);

  const isAdmin = profile?.isAdmin === true || user?.uid?.startsWith('hero-prototype') || user?.uid?.startsWith('google-prototype');

  useEffect(() => {
    setMounted(true);
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      setIsDark(false);
    } else {
      root.classList.add('dark');
      setIsDark(true);
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem('mock-user');
    if (auth) {
      try {
        await signOut(auth);
      } catch (e) {
        console.warn("Firebase signout failed, but mock state cleared.");
      }
    }
    toast({ title: "Signed Out", description: "See you next time, Hero." });
    window.location.href = '/';
  };

  const navItems = [
    { name: 'Services', href: '/services' },
    { name: 'Roadmap', href: '/roadmap' },
    { name: 'AI Helper', href: '/ai-helper' },
    { name: 'Calculator', href: '/calculator' },
    { name: 'Quiz', href: '/quiz' },
    { name: 'Playground', href: '/playground' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        <Link href="/" className="flex items-center gap-2 font-bold text-xl transition-transform hover:scale-105 shrink-0">
          <Flame className="w-6 h-6 text-secondary fill-secondary" />
          <div className="flex items-baseline">
            <span className="text-foreground">Firebase:</span>
            <span className="text-secondary ml-1 hidden xs:inline">Zero2Hero</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-primary transition-colors whitespace-nowrap">
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Search Bar */}
          <div className={cn(
            "relative flex items-center transition-all duration-300 ease-in-out",
            mounted && isSearchOpen ? "w-40 sm:w-64" : "w-10"
          )}>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full h-10 w-10 shrink-0 z-10"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                if (!isSearchOpen) {
                  setTimeout(() => searchInputRef.current?.focus(), 100);
                }
              }}
            >
              {mounted && isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </Button>
            
            <Input 
              ref={searchInputRef}
              placeholder="Search tools..." 
              className={cn(
                "absolute left-0 pl-10 rounded-full bg-muted/50 border-none ring-offset-background transition-all duration-300",
                mounted && isSearchOpen ? "opacity-100 w-full" : "opacity-0 w-0 pointer-events-none"
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  window.location.href = `/services?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
            />
          </div>

          <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="rounded-full h-10 w-10 shrink-0">
            {mounted && isDark ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 text-primary" />
            )}
          </Button>
          
          <div className="flex items-center">
            {mounted && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-muted p-0 border overflow-hidden shrink-0">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Hero Profile" className="w-full h-full object-cover" />
                    ) : (
                      <div className="bg-primary/20 w-full h-full flex items-center justify-center">
                        <UserIcon className="h-5 w-5 text-primary" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-[2.5rem] w-64 p-3 mt-2 border-none shadow-2xl">
                  <DropdownMenuLabel className="font-bold px-4 py-2">
                    <div className="flex flex-col">
                      <span className="text-sm truncate">{user.displayName || 'Hero Account'}</span>
                      <span className="text-[10px] text-muted-foreground font-normal truncate">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-2" />
                  <div className="px-4 py-3">
                    <div className="flex justify-between text-[10px] font-bold mb-1.5 text-muted-foreground">
                      <span>MASTERY</span>
                      <span>{completionPercentage}%</span>
                    </div>
                    <Progress value={completionPercentage} className="h-1.5" />
                  </div>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem asChild className="rounded-2xl cursor-pointer p-3 focus:bg-primary/10">
                    <Link href="/roadmap">
                      <CheckCircle2 className="mr-2 h-4 w-4" /> My Roadmap
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild className="rounded-2xl cursor-pointer p-3 focus:bg-primary/10 text-primary">
                      <Link href="/admin">
                        <ShieldCheck className="mr-2 h-4 w-4" /> Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem className="rounded-2xl cursor-pointer p-3 text-destructive focus:text-white focus:bg-destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                size="sm" 
                className="rounded-full px-4 gap-2 font-bold shrink-0" 
                asChild
              >
                <Link href="/login">
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              </Button>
            )}
          </div>

          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 shrink-0">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0 flex flex-col h-full rounded-l-[2.5rem] overflow-hidden border-none shadow-2xl">
                <SheetHeader className="p-6 border-b shrink-0 bg-primary text-white">
                  <SheetTitle className="flex items-center gap-2 text-white">
                    <Flame className="w-6 h-6 text-secondary fill-secondary" />
                    <span>Explorer</span>
                  </SheetTitle>
                  {mounted && user && (
                    <div className="mt-4 space-y-2 text-left">
                      <div className="flex justify-between text-[10px] font-bold text-white/70 uppercase">
                        <span>Learning Journey</span>
                        <span>{completionPercentage}%</span>
                      </div>
                      <Progress value={completionPercentage} className="h-1.5 bg-white/20" />
                    </div>
                  )}
                </SheetHeader>
                <ScrollArea className="flex-grow">
                  <div className="flex flex-col gap-2 p-4 pb-12">
                    {navItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link href={item.href} className="py-4 px-6 rounded-2xl hover:bg-muted text-lg font-bold transition-all flex items-center justify-between">
                          {item.name}
                        </Link>
                      </SheetClose>
                    ))}
                    {isAdmin && (
                      <SheetClose asChild>
                        <Link href="/admin" className="py-4 px-6 rounded-2xl hover:bg-primary/10 text-primary text-lg font-bold transition-all flex items-center justify-between">
                          Admin Dashboard <ShieldCheck className="h-5 w-5" />
                        </Link>
                      </SheetClose>
                    )}
                    <div className="pt-4 border-t mt-4">
                      {mounted && user ? (
                        <div className="space-y-2">
                          <p className="px-6 text-xs font-bold text-muted-foreground uppercase">Hero Account</p>
                          <SheetClose asChild>
                            <Link href="/roadmap" className="flex items-center gap-3 py-4 px-6 rounded-2xl hover:bg-muted font-medium">
                              <UserIcon className="h-5 w-5" /> My Progress
                            </Link>
                          </SheetClose>
                          <Button variant="ghost" className="w-full justify-start py-6 px-6 rounded-2xl text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
                            <LogOut className="mr-3 h-5 w-5" /> Logout
                          </Button>
                        </div>
                      ) : (
                        <SheetClose asChild>
                          <Button className="w-full py-6 rounded-2xl font-bold" asChild>
                            <Link href="/login">
                              <LogIn className="mr-2 h-5 w-5" /> Login to Save
                            </Link>
                          </Button>
                        </SheetClose>
                      )}
                    </div>
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
