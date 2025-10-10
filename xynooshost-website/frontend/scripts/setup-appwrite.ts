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

// Helper function to add delay between operations
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Helper function to log audit events
async function logAudit(databases: Databases, dbId: string, action: string, userId: string, resourceType: string, resourceId?: string, details?: string) {
  try {
    await databases.createDocument(dbId, 'audit_logs', ID.unique(), {
      action,
      user_id: userId,
      resource_type: resourceType,
      resource_id: resourceId || '',
      details: details || '',
      timestamp: new Date().toISOString(),
      ip_address: 'system'
    });
    console.log(`Logged audit event: ${action} for ${resourceType}`);
  } catch (e) {
    console.log('Failed to log audit event:', e);
  }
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

  // 3) Collections: audit_logs, clusters, users, admins
  async function ensureCollection(id: string, name: string, attributes: any[] = []) {
    try {
      await databases.getCollection(DB_ID, id);
      console.log(`Collection ${id} exists`);
    } catch {
      // Create collection
      await databases.createCollection(DB_ID, id, name);
      console.log(`Created collection ${id}`);
      
      // Add attributes if provided
      for (const attr of attributes) {
        try {
          if (attr.array) {
            await databases.createStringAttribute(DB_ID, id, attr.key, attr.size, attr.required, undefined, attr.array);
          } else {
            // For required attributes, don't set default values
            const defaultValue = attr.required ? undefined : attr.default;
            await databases.createStringAttribute(DB_ID, id, attr.key, attr.size, attr.required, defaultValue, attr.array);
          }
          console.log(`Added attribute ${attr.key} to collection ${id}`);
          await delay(500); // Add delay between attribute creation
        } catch (e) {
          console.log(`Failed to add attribute ${attr.key} to collection ${id}:`, e);
        }
      }
    }
  }

  // Define attributes for collections
  const userAttributes = [
    { key: 'email', size: 255, required: true, default: null, array: false },
    { key: 'name', size: 255, required: false, default: null, array: false },
    { key: 'role', size: 50, required: false, default: 'user', array: false },
    { key: 'status', size: 50, required: false, default: 'active', array: false },
    { key: 'created_at', size: 50, required: true, default: null, array: false },
    { key: 'updated_at', size: 50, required: false, default: null, array: false }
  ];

  const adminAttributes = [
    { key: 'user_id', size: 255, required: true, default: null, array: false },
    { key: 'email', size: 255, required: true, default: null, array: false },
    { key: 'permissions', size: 1000, required: false, default: null, array: true },
    { key: 'created_at', size: 50, required: true, default: null, array: false },
    { key: 'last_login', size: 50, required: false, default: null, array: false }
  ];

  const auditLogAttributes = [
    { key: 'action', size: 255, required: true, default: null, array: false },
    { key: 'user_id', size: 255, required: true, default: null, array: false },
    { key: 'resource_type', size: 100, required: true, default: null, array: false },
    { key: 'resource_id', size: 255, required: false, default: null, array: false },
    { key: 'details', size: 2000, required: false, default: null, array: false },
    { key: 'timestamp', size: 50, required: true, default: null, array: false },
    { key: 'ip_address', size: 50, required: false, default: null, array: false }
  ];

  const clusterAttributes = [
    { key: 'name', size: 255, required: true, default: null, array: false },
    { key: 'status', size: 50, required: true, default: 'pending', array: false },
    { key: 'type', size: 100, required: true, default: null, array: false },
    { key: 'configuration', size: 5000, required: false, default: null, array: false },
    { key: 'owner_id', size: 255, required: true, default: null, array: false },
    { key: 'created_at', size: 50, required: true, default: null, array: false },
    { key: 'updated_at', size: 50, required: false, default: null, array: false }
  ];

  // Create collections with delay between operations
  console.log('Creating collections...');
  await ensureCollection('audit_logs', 'Audit Logs', auditLogAttributes);
  await delay(2000); // Wait 2 seconds
  
  await ensureCollection('users', 'Users', userAttributes);
  await delay(2000);
  
  await ensureCollection('admins', 'Admins', adminAttributes);
  await delay(2000);
  
  await ensureCollection('clusters', 'Clusters', clusterAttributes);
  await delay(2000);
  
  console.log('All collections created successfully!');

  // 4) Storage bucket for artifacts/logs
  const BUCKET_ID = process.env.APPWRITE_BUCKET_ID || 'artifacts';
  try {
    await storage.getBucket(BUCKET_ID);
    console.log('Bucket exists');
  } catch {
    await storage.createBucket(BUCKET_ID, 'Artifacts');
    console.log('Created bucket');
  }

  // 5) Create admin user with specific credentials
  const ADMIN_EMAIL = 'comdonate9@gmail.com';
  const ADMIN_PASSWORD = 'Samuelindrabastian12345678';
  const ADMIN_NAME = 'Admin User';
  
  try {
    // Check if admin user already exists
    const res = await users.list([Query.equal('email', ADMIN_EMAIL)]);
    let admin = res.users?.[0];
    
    if (!admin) {
      try {
        // Create admin user with email/password
        admin = await users.create(ID.unique(), ADMIN_EMAIL, undefined, ADMIN_PASSWORD, ADMIN_NAME);
        console.log(`Created admin user ${ADMIN_EMAIL} (id=${admin.$id})`);
        
        // Add admin record to admins collection
        try {
          await delay(1000); // Wait before creating document
          await databases.createDocument(DB_ID, 'admins', ID.unique(), {
            user_id: admin.$id,
            email: ADMIN_EMAIL,
            permissions: ['read', 'write', 'delete', 'manage_users', 'manage_clusters'],
            created_at: new Date().toISOString()
          });
          console.log(`Added admin record for ${ADMIN_EMAIL} to admins collection`);
        } catch (e) {
          console.log('Failed to add admin record to collection:', e);
        }
        
        // Add user record to users collection
        try {
          await delay(1000); // Wait before creating document
          await databases.createDocument(DB_ID, 'users', admin.$id, {
            email: ADMIN_EMAIL,
            name: ADMIN_NAME,
            role: 'admin',
            status: 'active',
            created_at: new Date().toISOString()
          });
          console.log(`Added user record for ${ADMIN_EMAIL} to users collection`);
        } catch (e) {
          console.log('Failed to add user record to collection:', e);
        }
        
        // Log audit events after documents are created
        try {
          await delay(1000);
          await logAudit(databases, DB_ID, 'admin_created', admin.$id, 'admin', admin.$id, 'System setup - Admin user created');
          await delay(500);
          await logAudit(databases, DB_ID, 'user_created', admin.$id, 'user', admin.$id, 'System setup - Admin user profile created');
        } catch (e) {
          console.log('Failed to log audit events:', e);
        }
        
      } catch (e) {
        console.log('Failed to create admin user:', e);
      }
    } else {
      console.log(`Admin user ${ADMIN_EMAIL} already exists (id=${admin.$id})`);
    }
    
    if (admin) {
      // Try to add to admins team
      try {
        // Create membership with email instead of userId for better compatibility
        await teams.createMembership(ADMIN_TEAM_ID, [], undefined, admin.email);
        console.log(`Added ${ADMIN_EMAIL} to admins team`);
      } catch (e) {
        console.log('Could not add admin to team (may already be member):', e);
        
        // Alternative: try with userId but ensure proper format
        try {
          await teams.createMembership(ADMIN_TEAM_ID, [], admin.$id);
          console.log(`Added ${ADMIN_EMAIL} to admins team via userId`);
        } catch (e2) {
          console.log('Alternative team membership method also failed:', e2);
        }
      }
    }
  } catch (e) {
    console.log('Error in admin user setup:', e);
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
