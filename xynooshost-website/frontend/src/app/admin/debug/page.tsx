'use client';

import { useEffect, useState } from 'react';
import { account } from '@/lib/appwrite';

import type { Models } from 'appwrite';

export default function DebugDashboard() {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
        console.log('Dashboard: Current user:', currentUser);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError(String(e));
        }
        console.log('Dashboard: No user session:', e);
      }
    };

    checkUser();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Debug Dashboard</h1>
      
      {user ? (
        <div>
          <p className="text-green-600">✅ User logged in: {user.email}</p>
          <pre className="bg-gray-100 p-4 mt-4 rounded">
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      ) : error ? (
        <p className="text-red-600">❌ Error: {error}</p>
      ) : (
        <p>Loading...</p>
      )}

      <div className="mt-8">
        <a 
          href="/admin/login" 
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Back to Login
        </a>
      </div>
    </div>
  );
}