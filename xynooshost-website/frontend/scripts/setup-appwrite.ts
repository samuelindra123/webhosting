// scripts/setup-appwrite.ts
// Bootstrap Appwrite resources: Database, Collections, Storage Bucket, Admin Team.
// Run with: npm run setup:appwrite

import 'dotenv/config';
import { Client, Databases, Storage, Teams, Users, Query, ID } from 'node-appwrite';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

function getEnv(name: string, optional = false) {
  const v = process.env[name];
  if (!v && !optional) throw new Error(`Missing env ${name}`);
  return v as string;
}

async function main() {
  const endpoint = process.env.APPWRITE_ENDPOINT || process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY; // server admin key

  if (!endpoint) throw new Error('Missing env APPWRITE_ENDPOINT or NEXT_PUBLIC_APPWRITE_ENDPOINT');
  if (!projectId) throw new Error('Missing env APPWRITE_PROJECT_ID or NEXT_PUBLIC_APPWRITE_PROJECT_ID');
  if (!apiKey) throw new Error('Missing env APPWRITE_API_KEY');

  const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
  const databases = new Databases(client);
  const storage = new Storage(client);
  const teams = new Teams(client);
  const users = new Users(client);

  // 1) Create Admin team (id: admins)
  const ADMIN_TEAM_ID = process.env.APPWRITE_ADMIN_TEAM_ID || process.env.NEXT_PUBLIC_APPWRITE_ADMIN_TEAM_ID || 'admins';
  try {
    await teams.get(ADMIN_TEAM_ID);
    console.log('Admin team exists');
  } catch {
    await teams.create(ADMIN_TEAM_ID, 'Admins');
    console.log('Created Admin team');
  }

  // 2) Create default database
  const DB_ID = process.env.APPWRITE_DB_ID || 'platform';
  try {
    await databases.get(DB_ID);
    console.log('Database exists');
  } catch {
    await databases.create(DB_ID, 'Platform DB');
    console.log('Created Database');
  }

  // 3) Collections: audit_logs, clusters (examples)
  async function ensureCollection(id: string, name: string) {
    try {
      await databases.getCollection(DB_ID, id);
      console.log(`Collection ${id} exists`);
    } catch {
      // Minimal required args; adjust permissions/indexes as needed later
      await databases.createCollection(DB_ID, id, name);
      console.log(`Created collection ${id}`);
    }
  }

  await ensureCollection('audit_logs', 'Audit Logs');
  await ensureCollection('clusters', 'Clusters');

  // 4) Storage bucket for artifacts/logs
  const BUCKET_ID = process.env.APPWRITE_BUCKET_ID || 'artifacts';
  try {
    await storage.getBucket(BUCKET_ID);
    console.log('Bucket exists');
  } catch {
    await storage.createBucket(BUCKET_ID, 'Artifacts');
    console.log('Created bucket');
  }

  // 5) Optionally add existing user to admin team
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  if (ADMIN_EMAIL) {
    try {
      const res = await users.list([Query.equal('email', ADMIN_EMAIL)]);
      let admin = res.users?.[0];
      if (!admin) {
        if (!ADMIN_PASSWORD) {
          console.log(`ADMIN_PASSWORD not set; cannot create admin user for ${ADMIN_EMAIL}.`);
        } else {
          try {
            // Create admin user with email/password
            // Using createEmailUser if available in SDK; fall back via any casting
            // @ts-ignore
            admin = await (users as any).createEmailUser(ID.unique(), ADMIN_EMAIL, ADMIN_PASSWORD, 'Admin');
            console.log(`Created admin user ${ADMIN_EMAIL} (id=${admin.$id}).`);
          } catch (e) {
            console.log('Failed to create admin user via server SDK. You may create it manually in console.');
          }
        }
      }
      if (admin) {
        // Try to add to admins team directly (may fail if SDK requires invite flow)
        try {
          // @ts-ignore - Some SDK versions support direct userId membership
          await (teams as any).createMembership(ADMIN_TEAM_ID, ['owner'], admin.$id);
          console.log(`Added ${ADMIN_EMAIL} to admins team.`);
        } catch (e) {
          console.log('Could not directly add admin to team; invite via console or implement invite flow.');
        }
      } else {
        console.log(`Admin user with email ${ADMIN_EMAIL} not found; skipping team assignment`);
      }
    } catch (e) {
      console.log('Could not search users for admin assignment');
    }
  }

  // Output a generated env file with created resource IDs for convenience
  const generatedEnv = [
    `APPWRITE_DB_ID=${DB_ID}`,
    `APPWRITE_BUCKET_ID=${BUCKET_ID}`,
    `APPWRITE_ADMIN_TEAM_ID=${ADMIN_TEAM_ID}`,
  ].join('\n');
  const outPath = path.join(process.cwd(), '.env.appwrite.generated');
  try {
    await writeFile(outPath, generatedEnv + '\n', 'utf8');
    console.log(`Wrote ${outPath}`);
  } catch {
    console.log('Could not write generated env file');
  }

  console.log('Appwrite setup complete.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
