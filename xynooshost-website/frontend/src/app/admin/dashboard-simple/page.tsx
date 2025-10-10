'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

type AppwriteUser = {
  $id: string;
  $createdAt: string;
  email: string;
  name?: string;
  // Add other fields as needed
};

export default function SimpleAdminDashboard() {
  const [user, setUser] = useState<AppwriteUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
        console.log('Simple Dashboard: User verified:', currentUser.email);
      } catch (error) {
        console.log('Simple Dashboard: No session found, redirecting...');
        window.location.href = '/admin/login';
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            🎉 Dashboard Access Successful!
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome to the admin dashboard, {user.name || user.email}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>✅ Session Verified</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Name:</strong> {user.name || 'Not set'}</p>
                <p><strong>User ID:</strong> {user.$id}</p>
                <p><strong>Created:</strong> {new Date(user.$createdAt).toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🔧 Debug Info</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Route:</strong> /admin/dashboard-simple</p>
                <p><strong>AdminGuard:</strong> ❌ Disabled for testing</p>
                <p><strong>Middleware:</strong> ✅ Bypassed</p>
                <p><strong>Status:</strong> 🟢 Working!</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 flex gap-4">
          <Link href="/admin/login">
            <Button variant="outline">
              Back to Login
            </Button>
          </Link>
          
          <Link href="/admin/dashboard">
            <Button>
              Try Real Dashboard
            </Button>
          </Link>

          <Button
            onClick={async () => {
              try {
                await account.deleteSession('current');
                window.location.href = '/admin/login';
              } catch (error) {
                console.error('Logout failed:', error);
              }
            }}
            variant="destructive"
          >
            Logout
          </Button>
        </div>

        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold mb-2">Full User Object:</h3>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}