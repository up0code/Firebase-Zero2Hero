"use client";

import { useUser } from '@/firebase/auth/use-user';
import { useFirebase } from '@/firebase/provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useCollection } from '@/firebase/firestore/use-collection';
import { doc, collection, query, limit } from 'firebase/firestore';
import { useMemo, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  Loader2, 
  AlertTriangle, 
  Activity, 
  MoreVertical, 
  UserPlus, 
  Trash2, 
  RefreshCcw,
  BarChart3,
  Server,
  Zap
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ROADMAP_STEPS } from '@/lib/firebase-data';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useToast } from '@/hooks/use-toast';

// Mock data for prototype mode
const MOCK_USERS = [
  { id: '1', displayName: 'Alex Rivera', email: 'alex@example.com', isAdmin: false, completedTasks: { '0-0': true, '0-1': true, '0-2': true } },
  { id: '2', displayName: 'Sam Smith', email: 'sam@hero.io', isAdmin: true, completedTasks: { '0-0': true, '0-1': true, '0-2': true, '1-0': true, '1-1': true } },
  { id: '3', displayName: 'Jordan Lee', email: 'jordan@dev.com', isAdmin: false, completedTasks: { '0-0': true } },
  { id: '4', displayName: 'Casey Chen', email: 'casey@cloud.com', isAdmin: false, completedTasks: {} },
  { id: '5', displayName: 'Taylor Wong', email: 'taylor@firebase.com', isAdmin: false, completedTasks: { '0-0': true, '0-1': true, '0-2': true, '0-3': true, '0-4': true, '1-0': true } },
];

export default function AdminPage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const userDocRef = useMemo(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile, loading: docLoading } = useDoc<any>(userDocRef);

  const usersQuery = useMemo(() => (db ? query(collection(db, 'users'), limit(50)) : null), [db]);
  const { data: realUsers, loading: usersLoading } = useCollection<any>(usersQuery);

  const isPrototype = user?.uid?.startsWith('hero-prototype') || user?.uid?.startsWith('google-prototype');
  const isAdmin = profile?.isAdmin === true || isPrototype;

  const [displayUsers, setDisplayUsers] = useState<any[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (realUsers && realUsers.length > 0) {
      setDisplayUsers(realUsers);
    } else if (isPrototype) {
      setDisplayUsers(MOCK_USERS);
    }
  }, [realUsers, isPrototype]);

  if (authLoading || docLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <Card className="max-w-md mx-auto border-none shadow-2xl rounded-[2.5rem] p-8">
          <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-6">
            This section is for Admin Heroes only. Log in with an admin account or use Prototype Mode.
          </p>
          <div className="bg-muted p-4 rounded-2xl text-xs font-mono text-left overflow-x-auto">
            User: {user?.email}<br />
            Status: Unauthorized
          </div>
        </Card>
      </div>
    );
  }

  const totalTasks = ROADMAP_STEPS.reduce((acc, step) => acc + step.tasks.length, 0);

  // Prepare chart data
  const chartData = [
    { name: '0%', count: displayUsers.filter(u => Object.keys(u.completedTasks || {}).length === 0).length },
    { name: '1-25%', count: displayUsers.filter(u => {
      const count = Object.keys(u.completedTasks || {}).length;
      return count > 0 && count <= totalTasks * 0.25;
    }).length },
    { name: '26-50%', count: displayUsers.filter(u => {
      const count = Object.keys(u.completedTasks || {}).length;
      return count > totalTasks * 0.25 && count <= totalTasks * 0.5;
    }).length },
    { name: '51-75%', count: displayUsers.filter(u => {
      const count = Object.keys(u.completedTasks || {}).length;
      return count > totalTasks * 0.5 && count <= totalTasks * 0.75;
    }).length },
    { name: '76-100%', count: displayUsers.filter(u => {
      const count = Object.keys(u.completedTasks || {}).length;
      return count > totalTasks * 0.75;
    }).length },
  ];

  const handleAction = (action: string, userName: string) => {
    toast({
      title: "Action Triggered",
      description: `Action "${action}" performed for user ${userName}. (Prototype simulation)`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <ShieldCheck className="text-primary h-10 w-10" /> Admin Dashboard
            </h1>
            {isPrototype && (
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">
                Prototype Mode
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground">Comprehensive platform management and user insights.</p>
        </div>
        <div className="flex gap-4">
          <Card className="border-none bg-primary text-white px-6 py-4 flex items-center gap-4 shadow-xl rounded-3xl">
            <Users className="h-8 w-8 text-secondary" />
            <div>
              <p className="text-[10px] uppercase font-bold text-white/70">Total Users</p>
              <p className="text-2xl font-black">{displayUsers.length}</p>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Main User Activity Table */}
        <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="text-blue-500" /> User Management
              </CardTitle>
              <CardDescription>Track and manage user roles and progress</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl">
              <UserPlus className="mr-2 h-4 w-4" /> Add User
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersLoading && realUsers.length === 0 ? (
                  <TableRow><TableCell colSpan={4} className="text-center py-8"><Loader2 className="animate-spin mx-auto" /></TableCell></TableRow>
                ) : displayUsers.map((u) => {
                  const completedCount = Object.values(u.completedTasks || {}).filter(Boolean).length;
                  const percentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
                  return (
                    <TableRow key={u.id} className="hover:bg-muted/30">
                      <TableCell>
                        <div className="font-bold">{u.displayName || 'Anonymous'}</div>
                        <div className="text-[10px] text-muted-foreground">{u.email}</div>
                      </TableCell>
                      <TableCell className="w-1/4">
                        <div className="space-y-1">
                          <Progress value={percentage} className="h-1.5" />
                          <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                            <span>{completedCount}/{totalTasks}</span>
                            <span>{percentage}%</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {u.isAdmin ? (
                          <Badge className="bg-primary hover:bg-primary/90 rounded-lg">Admin</Badge>
                        ) : (
                          <Badge variant="secondary" className="rounded-lg">Hero</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-2xl border-none shadow-2xl p-2 w-48">
                            <DropdownMenuLabel>User Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleAction('Change Role', u.displayName)} className="rounded-xl cursor-pointer">
                              <ShieldCheck className="mr-2 h-4 w-4" /> Change Role
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleAction('Reset Progress', u.displayName)} className="rounded-xl cursor-pointer">
                              <RefreshCcw className="mr-2 h-4 w-4" /> Reset Progress
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleAction('Delete User', u.displayName)} className="rounded-xl cursor-pointer text-destructive focus:bg-destructive focus:text-white">
                              <Trash2 className="mr-2 h-4 w-4" /> Delete User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Stats and Charts */}
        <div className="space-y-8">
          {/* Progress Chart */}
          <Card className="border-none shadow-xl rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="text-purple-500" /> Mastery Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                    <XAxis 
                      dataKey="name" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                    />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 4, 4]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(var(--primary) / ${0.2 + (index * 0.2)})`} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Server className="text-green-500" /> System Health
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-card rounded-2xl border shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold">Firestore</span>
                </div>
                <span className="text-[10px] text-green-600 font-bold">Operational</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-card rounded-2xl border shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold">Authentication</span>
                </div>
                <span className="text-[10px] text-green-600 font-bold">Operational</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-card rounded-2xl border shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <span className="text-xs font-semibold">AI Services</span>
                </div>
                <span className="text-[10px] text-yellow-600 font-bold">Slow Response</span>
              </div>
            </CardContent>
          </Card>

          {/* Pro Tip */}
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-gradient-to-br from-primary to-accent text-white">
            <CardContent className="pt-6">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4" /> Admin Tip
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Use the AI Helper to generate custom Security Rules for specific user groups or to draft new roadmap tasks based on trending Firebase features.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}