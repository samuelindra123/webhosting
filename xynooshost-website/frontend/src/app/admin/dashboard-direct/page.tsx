'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, Server, Activity, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DirectDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] DIRECT-DASHBOARD: Starting authentication check...`);
    
    const verifyAccess = async () => {
      try {
        console.log(`[${timestamp}] DIRECT-DASHBOARD: Getting current user...`);
        const currentUser = await account.get();
        console.log(`[${timestamp}] DIRECT-DASHBOARD: User found:`, currentUser.email);
        
        // Check if admin
        const adminEmails = ['comdonate9@gmail.com'];
        const isAdmin = adminEmails.includes(currentUser.email);
        
        if (!isAdmin) {
          console.log(`[${timestamp}] DIRECT-DASHBOARD: Not admin, will redirect...`);
          setError('Access denied - Admin privileges required');
          setTimeout(() => router.replace('/auth'), 2000);
          return;
        }
        
        console.log(`[${timestamp}] DIRECT-DASHBOARD: ✅ Admin verified, loading dashboard`);
        setUser(currentUser);
      } catch (error: any) {
        console.log(`[${timestamp}] DIRECT-DASHBOARD: ❌ Session invalid:`, error.message);
        setError('Session expired or invalid');
        setTimeout(() => router.replace('/admin/login'), 2000);
      } finally {
        setLoading(false);
        console.log(`[${timestamp}] DIRECT-DASHBOARD: Loading complete`);
      }
    };

    verifyAccess();
  }, [router]);

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      router.replace('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Authenticating...</p>
          <p className="text-xs text-muted-foreground mt-2">Direct Dashboard (No Middleware/AdminGuard)</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <p className="text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Loading user data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold">XynoosHost Admin Dashboard (Direct)</h1>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user.email}
            </span>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="space-y-8">
          {/* Success Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-blue-800 mb-2">
              🚀 Direct Dashboard Access
            </h2>
            <p className="text-blue-700">
              This dashboard bypasses middleware and AdminGuard completely. 
              Logged in as {user.email} at {new Date().toLocaleString()}
            </p>
            <div className="mt-2 text-sm text-blue-600">
              <p>✅ No middleware processing</p>
              <p>✅ No AdminGuard wrapper</p>
              <p>✅ Direct authentication check only</p>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Active Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Running Clusters</CardTitle>
                <Server className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">573</div>
                <p className="text-xs text-muted-foreground">+180.1% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Server Health</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">99.98%</div>
                <p className="text-xs text-muted-foreground">
                  <Badge className="bg-green-500 hover:bg-green-600">Optimal</Badge>
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Revenue (MTD)</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Deployments Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Deployments</CardTitle>
              <CardDescription>An overview of the most recent platform activities.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Olivia Martin</TableCell>
                    <TableCell>Deployed `project-phoenix`</TableCell>
                    <TableCell><Badge>Success</Badge></TableCell>
                    <TableCell>2023-10-05 14:30</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Jackson Lee</TableCell>
                    <TableCell>Updated `auth-service`</TableCell>
                    <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                    <TableCell>2023-10-05 14:25</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Isabella Nguyen</TableCell>
                    <TableCell>Scaled `api-gateway`</TableCell>
                    <TableCell><Badge>Success</Badge></TableCell>
                    <TableCell>2023-10-05 14:20</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Test Navigation */}
          <Card>
            <CardHeader>
              <CardTitle>Test Other Dashboard Versions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <Link href="/admin/dashboard">
                  <Button variant="outline" className="w-full">
                    Real Dashboard (with Guards)
                  </Button>
                </Link>
                <Link href="/admin/dashboard-fixed">
                  <Button variant="outline" className="w-full">
                    Fixed Dashboard
                  </Button>
                </Link>
                <Link href="/admin/dashboard-simple">
                  <Button variant="outline" className="w-full">
                    Simple Dashboard
                  </Button>
                </Link>
                <Link href="/admin/debug">
                  <Button variant="outline" className="w-full">
                    Debug Page
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}