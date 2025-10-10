// scripts/reset-collections.ts
// Script untuk menghapus dan membuat ulang collections
// Run with: npx tsx scripts/reset-collections.ts

import 'dotenv/config';
import { Client, Databases, ID } from 'node-appwrite';

async function main() {
  const endpoint = process.env.APPWRITE_ENDPOINT || process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;

  if (!endpoint) throw new Error('Missing APPWRITE_ENDPOINT');
  if (!projectId) throw new Error('Missing APPWRITE_PROJECT_ID');
  if (!apiKey) throw new Error('Missing APPWRITE_API_KEY');

  const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
  const databases = new Databases(client);
  const DB_ID = process.env.APPWRITE_DB_ID || 'platform';

  // Helper function to add delay
  function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Collections to reset
  const collectionsToReset = ['users', 'admins'];

  for (const collectionId of collectionsToReset) {
    try {
      // Try to delete existing collection
      console.log(`Deleting collection: ${collectionId}`);
      await databases.deleteCollection(DB_ID, collectionId);
      console.log(`✓ Deleted collection: ${collectionId}`);
      await delay(2000);
    } catch (e) {
      console.log(`Collection ${collectionId} doesn't exist or cannot be deleted`);
    }
  }

  // Recreate users collection
  try {
    console.log('Creating users collection...');
    await databases.createCollection(DB_ID, 'users', 'Users');
    await delay(1000);

    // Add attributes one by one with delays
    await databases.createStringAttribute(DB_ID, 'users', 'email', 255, true);
    console.log('✓ Added email attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'users', 'name', 255, false);
    console.log('✓ Added name attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'users', 'role', 50, false, 'user');
    console.log('✓ Added role attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'users', 'status', 50, false, 'active');
    console.log('✓ Added status attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'users', 'created_at', 50, true);
    console.log('✓ Added created_at attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'users', 'updated_at', 50, false);
    console.log('✓ Added updated_at attribute');
    await delay(1000);

    console.log('✅ Users collection created successfully');
  } catch (e) {
    console.error('❌ Failed to create users collection:', e);
  }

  // Recreate admins collection
  try {
    console.log('Creating admins collection...');
    await databases.createCollection(DB_ID, 'admins', 'Admins');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'admins', 'user_id', 255, true);
    console.log('✓ Added user_id attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'admins', 'email', 255, true);
    console.log('✓ Added email attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'admins', 'permissions', 1000, false, undefined, true);
    console.log('✓ Added permissions attribute (array)');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'admins', 'created_at', 50, true);
    console.log('✓ Added created_at attribute');
    await delay(1000);

    await databases.createStringAttribute(DB_ID, 'admins', 'last_login', 50, false);
    console.log('✓ Added last_login attribute');
    await delay(1000);

    console.log('✅ Admins collection created successfully');
  } catch (e) {
    console.error('❌ Failed to create admins collection:', e);
  }

  console.log('🎉 Collection reset complete!');
  console.log('💡 Now run: npm run setup:appwrite');
}

main().catch(console.error);