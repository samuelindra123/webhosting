// scripts/fix-admin-user.ts
// Script untuk menambahkan admin user yang sudah ada ke collections
// Run with: npx tsx scripts/fix-admin-user.ts

import 'dotenv/config';
import { Client, Databases, Users, Query, ID } from 'node-appwrite';

async function main() {
  const endpoint = process.env.APPWRITE_ENDPOINT || process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;

  if (!endpoint) throw new Error('Missing APPWRITE_ENDPOINT');
  if (!projectId) throw new Error('Missing APPWRITE_PROJECT_ID');
  if (!apiKey) throw new Error('Missing APPWRITE_API_KEY');

  const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
  const databases = new Databases(client);
  const users = new Users(client);
  const DB_ID = process.env.APPWRITE_DB_ID || 'platform';

  const ADMIN_EMAIL = 'comdonate9@gmail.com';
  const ADMIN_NAME = 'Admin User';

  try {
    // Find admin user
    const response = await users.list([Query.equal('email', ADMIN_EMAIL)]);
    const admin = response.users?.[0];

    if (!admin) {
      console.log('❌ Admin user not found');
      return;
    }

    console.log(`✓ Found admin user: ${admin.email} (id: ${admin.$id})`);

    // Check if user already exists in users collection
    try {
      await databases.getDocument(DB_ID, 'users', admin.$id);
      console.log('✓ User already exists in users collection');
    } catch {
      // Add to users collection
      try {
        await databases.createDocument(DB_ID, 'users', admin.$id, {
          email: ADMIN_EMAIL,
          name: ADMIN_NAME,
          role: 'admin',
          status: 'active',
          created_at: new Date().toISOString()
        });
        console.log(`✅ Added user record for ${ADMIN_EMAIL} to users collection`);
      } catch (e) {
        console.log('❌ Failed to add user record:', e);
      }
    }

    // Check if admin record exists in admins collection
    try {
      const adminRecords = await databases.listDocuments(DB_ID, 'admins', [Query.equal('user_id', admin.$id)]);
      if (adminRecords.documents.length > 0) {
        console.log('✓ Admin record already exists in admins collection');
      } else {
        throw new Error('Admin record not found');
      }
    } catch {
      // Add to admins collection
      try {
        await databases.createDocument(DB_ID, 'admins', ID.unique(), {
          user_id: admin.$id,
          email: ADMIN_EMAIL,
          permissions: ['read', 'write', 'delete', 'manage_users', 'manage_clusters'],
          created_at: new Date().toISOString()
        });
        console.log(`✅ Added admin record for ${ADMIN_EMAIL} to admins collection`);
      } catch (e) {
        console.log('❌ Failed to add admin record:', e);
      }
    }

    // Log audit events
    try {
      await databases.createDocument(DB_ID, 'audit_logs', ID.unique(), {
        action: 'admin_setup_fixed',
        user_id: admin.$id,
        resource_type: 'admin',
        resource_id: admin.$id,
        details: 'Fixed admin user setup - Added to collections',
        timestamp: new Date().toISOString(),
        ip_address: 'system'
      });
      console.log('✅ Logged audit event');
    } catch (e) {
      console.log('❌ Failed to log audit event:', e);
    }

    console.log('🎉 Admin user setup fixed successfully!');
  } catch (e) {
    console.error('❌ Error:', e);
  }
}

main().catch(console.error);