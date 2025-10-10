// scripts/user-management.ts
// Utility script for user management operations
// Run with: npx tsx scripts/user-management.ts

import 'dotenv/config';
import { Client, Databases, Users, Teams, Query, ID } from 'node-appwrite';

interface CreateUserOptions {
  email: string;
  password: string;
  name: string;
  role?: 'user' | 'admin';
  isAdmin?: boolean;
}

interface UserManagement {
  createUser(options: CreateUserOptions): Promise<any>;
  deleteUser(userId: string): Promise<void>;
  updateUserRole(userId: string, role: 'user' | 'admin'): Promise<void>;
  listUsers(): Promise<any[]>;
  makeAdmin(userId: string): Promise<void>;
  removeAdmin(userId: string): Promise<void>;
  logAudit(action: string, userId: string, resourceType: string, resourceId?: string, details?: string): Promise<void>;
}

class AppwriteUserManagement implements UserManagement {
  private client: Client;
  private databases: Databases;
  private users: Users;
  private teams: Teams;
  private dbId: string;
  private adminTeamId: string;

  constructor() {
    const endpoint = process.env.APPWRITE_ENDPOINT || process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
    const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
    const apiKey = process.env.APPWRITE_API_KEY;

    if (!endpoint) throw new Error('Missing APPWRITE_ENDPOINT');
    if (!projectId) throw new Error('Missing APPWRITE_PROJECT_ID');
    if (!apiKey) throw new Error('Missing APPWRITE_API_KEY');

    this.dbId = process.env.APPWRITE_DB_ID || 'platform';
    this.adminTeamId = process.env.APPWRITE_ADMIN_TEAM_ID || 'admins';

    this.client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
    this.databases = new Databases(this.client);
    this.users = new Users(this.client);
    this.teams = new Teams(this.client);
  }

  async logAudit(action: string, userId: string, resourceType: string, resourceId?: string, details?: string): Promise<void> {
    try {
      await this.databases.createDocument(this.dbId, 'audit_logs', ID.unique(), {
        action,
        user_id: userId,
        resource_type: resourceType,
        resource_id: resourceId || '',
        details: details || '',
        timestamp: new Date().toISOString(),
        ip_address: 'system'
      });
      console.log(`✓ Logged audit event: ${action} for ${resourceType}`);
    } catch (e) {
      console.log('✗ Failed to log audit event:', e);
    }
  }

  async createUser(options: CreateUserOptions): Promise<any> {
    const { email, password, name, role = 'user', isAdmin = false } = options;

    try {
      // Check if user already exists
      const existingUsers = await this.users.list([Query.equal('email', email)]);
      if (existingUsers.users.length > 0) {
        throw new Error(`User with email ${email} already exists`);
      }

      // Create user in Appwrite Auth
      const user = await this.users.create(ID.unique(), email, undefined, password, name);
      console.log(`✓ Created user: ${email} (id: ${user.$id})`);

      // Add to users collection
      await this.databases.createDocument(this.dbId, 'users', user.$id, {
        email,
        name,
        role: isAdmin ? 'admin' : role,
        status: 'active',
        created_at: new Date().toISOString()
      });
      console.log(`✓ Added user record to users collection`);

      // If admin, add to admins collection and team
      if (isAdmin) {
        await this.makeAdmin(user.$id);
      }

      // Log audit event
      await this.logAudit('user_created', user.$id, 'user', user.$id, `User created with role: ${isAdmin ? 'admin' : role}`);

      return user;
    } catch (e) {
      console.error('✗ Failed to create user:', e);
      throw e;
    }
  }

  async deleteUser(userId: string): Promise<void> {
    try {
      // Get user info first
      const user = await this.users.get(userId);
      
      // Remove from collections
      try {
        await this.databases.deleteDocument(this.dbId, 'users', userId);
        console.log(`✓ Removed user record from users collection`);
      } catch (e) {
        console.log('User record not found in users collection');
      }

      // Remove from admins collection if exists
      try {
        const adminRecords = await this.databases.listDocuments(this.dbId, 'admins', [Query.equal('user_id', userId)]);
        for (const record of adminRecords.documents) {
          await this.databases.deleteDocument(this.dbId, 'admins', record.$id);
          console.log(`✓ Removed admin record`);
        }
      } catch (e) {
        console.log('Admin record not found');
      }

      // Delete from Appwrite Auth
      await this.users.delete(userId);
      console.log(`✓ Deleted user: ${user.email}`);

      // Log audit event
      await this.logAudit('user_deleted', userId, 'user', userId, `User deleted: ${user.email}`);
    } catch (e) {
      console.error('✗ Failed to delete user:', e);
      throw e;
    }
  }

  async updateUserRole(userId: string, role: 'user' | 'admin'): Promise<void> {
    try {
      // Update users collection
      await this.databases.updateDocument(this.dbId, 'users', userId, {
        role,
        updated_at: new Date().toISOString()
      });
      console.log(`✓ Updated user role to: ${role}`);

      // If changing to admin, add admin privileges
      if (role === 'admin') {
        await this.makeAdmin(userId);
      } else {
        // If changing from admin, remove admin privileges
        await this.removeAdmin(userId);
      }

      // Log audit event
      await this.logAudit('user_role_updated', userId, 'user', userId, `Role changed to: ${role}`);
    } catch (e) {
      console.error('✗ Failed to update user role:', e);
      throw e;
    }
  }

  async makeAdmin(userId: string): Promise<void> {
    try {
      const user = await this.users.get(userId);

      // Add to admins collection
      const adminRecords = await this.databases.listDocuments(this.dbId, 'admins', [Query.equal('user_id', userId)]);
      if (adminRecords.documents.length === 0) {
        await this.databases.createDocument(this.dbId, 'admins', ID.unique(), {
          user_id: userId,
          email: user.email,
          permissions: ['read', 'write', 'delete', 'manage_users', 'manage_clusters'],
          created_at: new Date().toISOString()
        });
        console.log(`✓ Added to admins collection`);
      }

      // Add to admin team
      try {
        await this.teams.createMembership(this.adminTeamId, [], undefined, user.email, userId, undefined, user.name);
        console.log(`✓ Added to admin team`);
      } catch (e) {
        console.log('User may already be in admin team');
      }

      // Update role in users collection
      await this.databases.updateDocument(this.dbId, 'users', userId, {
        role: 'admin',
        updated_at: new Date().toISOString()
      });

      // Log audit event
      await this.logAudit('admin_privileges_granted', userId, 'admin', userId, 'User granted admin privileges');
    } catch (e) {
      console.error('✗ Failed to make user admin:', e);
      throw e;
    }
  }

  async removeAdmin(userId: string): Promise<void> {
    try {
      // Remove from admins collection
      const adminRecords = await this.databases.listDocuments(this.dbId, 'admins', [Query.equal('user_id', userId)]);
      for (const record of adminRecords.documents) {
        await this.databases.deleteDocument(this.dbId, 'admins', record.$id);
        console.log(`✓ Removed from admins collection`);
      }

      // Remove from admin team
      try {
        const memberships = await this.teams.listMemberships(this.adminTeamId);
        const userMembership = memberships.memberships.find(m => m.userId === userId);
        if (userMembership) {
          await this.teams.deleteMembership(this.adminTeamId, userMembership.$id);
          console.log(`✓ Removed from admin team`);
        }
      } catch (e) {
        console.log('User not found in admin team');
      }

      // Update role in users collection
      await this.databases.updateDocument(this.dbId, 'users', userId, {
        role: 'user',
        updated_at: new Date().toISOString()
      });

      // Log audit event
      await this.logAudit('admin_privileges_revoked', userId, 'admin', userId, 'Admin privileges revoked');
    } catch (e) {
      console.error('✗ Failed to remove admin privileges:', e);
      throw e;
    }
  }

  async listUsers(): Promise<any[]> {
    try {
      const response = await this.databases.listDocuments(this.dbId, 'users');
      return response.documents;
    } catch (e) {
      console.error('✗ Failed to list users:', e);
      throw e;
    }
  }
}

// CLI Commands
async function main() {
  const userMgmt = new AppwriteUserManagement();
  const command = process.argv[2];

  switch (command) {
    case 'create-user':
      const email = process.argv[3];
      const password = process.argv[4];
      const name = process.argv[5];
      const isAdmin = process.argv[6] === 'true';
      
      if (!email || !password || !name) {
        console.log('Usage: npx tsx scripts/user-management.ts create-user <email> <password> <name> [isAdmin]');
        process.exit(1);
      }
      
      await userMgmt.createUser({ email, password, name, isAdmin });
      break;

    case 'list-users':
      const users = await userMgmt.listUsers();
      console.log('\n📋 Users:');
      users.forEach(user => {
        console.log(`  - ${user.email} (${user.name}) - Role: ${user.role} - Status: ${user.status}`);
      });
      break;

    case 'make-admin':
      const userId = process.argv[3];
      if (!userId) {
        console.log('Usage: npx tsx scripts/user-management.ts make-admin <userId>');
        process.exit(1);
      }
      await userMgmt.makeAdmin(userId);
      break;

    case 'remove-admin':
      const userIdToRemove = process.argv[3];
      if (!userIdToRemove) {
        console.log('Usage: npx tsx scripts/user-management.ts remove-admin <userId>');
        process.exit(1);
      }
      await userMgmt.removeAdmin(userIdToRemove);
      break;

    case 'delete-user':
      const userIdToDelete = process.argv[3];
      if (!userIdToDelete) {
        console.log('Usage: npx tsx scripts/user-management.ts delete-user <userId>');
        process.exit(1);
      }
      await userMgmt.deleteUser(userIdToDelete);
      break;

    default:
      console.log(`
🔧 User Management CLI

Available commands:
  create-user <email> <password> <name> [isAdmin]  - Create a new user
  list-users                                       - List all users
  make-admin <userId>                              - Grant admin privileges
  remove-admin <userId>                            - Revoke admin privileges
  delete-user <userId>                             - Delete a user

Examples:
  npx tsx scripts/user-management.ts create-user john@example.com password123 "John Doe"
  npx tsx scripts/user-management.ts create-user admin@example.com password123 "Admin User" true
  npx tsx scripts/user-management.ts list-users
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { AppwriteUserManagement };