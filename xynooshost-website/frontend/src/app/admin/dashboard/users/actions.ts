"use server";

import { Client, Users, Models } from "node-appwrite";

function getAdminUsersService() {
  const endpoint = process.env.APPWRITE_ENDPOINT || process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID || process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;

  if (!endpoint) throw new Error("APPWRITE_ENDPOINT is not set");
  if (!projectId) throw new Error("APPWRITE_PROJECT_ID is not set");
  if (!apiKey) throw new Error("APPWRITE_API_KEY is not set (server-side)");

  const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
  return new Users(client);
}

export async function listUsers(): Promise<Models.User<Models.Preferences>[]> {
  const users = getAdminUsersService();
  const res = await users.list();
  // res has shape { total, users }
  // @ts-ignore - SDK typing
  return (res.users ?? res.usersList ?? res) as Models.User<Models.Preferences>[];
}

export async function updateUserStatus(userId: string, status: boolean) {
  const users = getAdminUsersService();
  // Appwrite SDK: users.updateStatus(userId, boolean)
  // @ts-ignore - SDK typing variations
  return await users.updateStatus(userId, status);
}
