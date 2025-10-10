'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export default function DiagnosticPage() {
  const [diagnostics, setDiagnostics] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const runDiagnostics = async () => {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] DIAGNOSTICS: Starting comprehensive check...`);
      
      const results: any = {
        timestamp,
        pathname,
        url: window.location.href,
        userAgent: navigator.userAgent,
        cookies: {},
        session: null,
        user: null,
        adminCheck: false,
        errors: []
      };

      try {
        // Check cookies
        document.cookie.split(';').forEach(cookie => {
          const [name, value] = cookie.trim().split('=');
          if (name && name.includes('session')) {
            results.cookies[name] = value ? 'present' : 'empty';
          }
        });

        // Check Appwrite session
        try {
          const user = await account.get();
          results.session = 'valid';
          results.user = {
            id: user.$id,
            email: user.email,
            name: user.name,
            createdAt: user.$createdAt
          };

          // Check admin status
          const adminEmails = ['comdonate9@gmail.com'];
          results.adminCheck = adminEmails.includes(user.email);

          console.log(`[${timestamp}] DIAGNOSTICS: User session valid:`, user.email);
        } catch (error: any) {
          results.session = 'invalid';
          results.errors.push(`Session error: ${error.message}`);
          console.log(`[${timestamp}] DIAGNOSTICS: Session invalid:`, error.message);
        }

        // Check environment variables
        results.env = {
          appwriteEndpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'missing',
          appwriteProject: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || 'missing',
          adminEmails: process.env.NEXT_PUBLIC_ADMIN_EMAILS || 'missing'
        };

        // Test navigation capabilities
        results.navigation = {
          routerAvailable: !!router,
          pathnameAvailable: !!pathname,
          windowLocationAvailable: !!window.location
        };

      } catch (error: any) {
        results.errors.push(`Diagnostic error: ${error.message}`);
        console.error(`[${timestamp}] DIAGNOSTICS: Error:`, error);
      }

      setDiagnostics(results);
      setLoading(false);
      console.log(`[${timestamp}] DIAGNOSTICS: Complete:`, results);
    };

    runDiagnostics();
  }, [router, pathname]);

  const testNavigation = async (target: string) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] DIAGNOSTICS: Testing navigation to ${target}`);
    
    try {
      console.log(`[${timestamp}] DIAGNOSTICS: Using router.push()`);
      await router.push(target);
      console.log(`[${timestamp}] DIAGNOSTICS: Router navigation successful`);
    } catch (error) {
      console.log(`[${timestamp}] DIAGNOSTICS: Router failed, trying window.location`);
      window.location.href = target;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Running diagnostics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">🔍 Admin Dashboard Diagnostics</h1>
        
        {/* Session Status */}
        <Card>
          <CardHeader>
            <CardTitle>Session & Authentication</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="font-semibold">Session Status</p>
                <Badge variant={diagnostics.session === 'valid' ? 'default' : 'destructive'}>
                  {diagnostics.session || 'unknown'}
                </Badge>
              </div>
              <div>
                <p className="font-semibold">Admin Status</p>
                <Badge variant={diagnostics.adminCheck ? 'default' : 'destructive'}>
                  {diagnostics.adminCheck ? 'Admin' : 'Not Admin'}
                </Badge>
              </div>
              {diagnostics.user && (
                <div className="md:col-span-2">
                  <p className="font-semibold">User Info</p>
                  <pre className="text-sm bg-gray-100 p-2 rounded mt-1">
                    {JSON.stringify(diagnostics.user, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Environment & Config */}
        <Card>
          <CardHeader>
            <CardTitle>Environment & Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p><strong>Current URL:</strong> {diagnostics.url}</p>
              <p><strong>Pathname:</strong> {diagnostics.pathname}</p>
              <p><strong>Timestamp:</strong> {diagnostics.timestamp}</p>
              
              <div className="mt-4">
                <p className="font-semibold">Environment Variables</p>
                <pre className="text-sm bg-gray-100 p-2 rounded mt-1">
                  {JSON.stringify(diagnostics.env, null, 2)}
                </pre>
              </div>

              <div className="mt-4">
                <p className="font-semibold">Cookies (Session-related)</p>
                <pre className="text-sm bg-gray-100 p-2 rounded mt-1">
                  {JSON.stringify(diagnostics.cookies, null, 2)}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Errors */}
        {diagnostics.errors.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Errors Detected</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {diagnostics.errors.map((error: string, index: number) => (
                  <li key={index} className="text-red-600">• {error}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Navigation Tests */}
        <Card>
          <CardHeader>
            <CardTitle>Navigation Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button 
                onClick={() => testNavigation('/admin/dashboard')}
                variant="outline"
              >
                Test Real Dashboard
              </Button>
              <Button 
                onClick={() => testNavigation('/admin/dashboard-fixed')}
                variant="outline"
              >
                Test Fixed Dashboard
              </Button>
              <Button 
                onClick={() => testNavigation('/admin/dashboard-direct')}
                variant="outline"
              >
                Test Direct Dashboard
              </Button>
            </div>
            
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              <Link href="/admin/login">
                <Button variant="secondary" className="w-full">
                  Back to Login
                </Button>
              </Link>
              <Button 
                onClick={() => window.location.reload()}
                variant="secondary"
              >
                Refresh Page
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Raw Data */}
        <Card>
          <CardHeader>
            <CardTitle>Complete Diagnostic Data</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
              {JSON.stringify(diagnostics, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}