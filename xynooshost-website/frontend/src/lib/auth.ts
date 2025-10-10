// src/lib/auth.ts
import { Client, Account, Teams } from 'appwrite';

const ADMIN_EMAILS = ['comdonate9@gmail.com']; // Add more admin emails here

export const isAdminUser = async (email: string): Promise<boolean> => {
  return ADMIN_EMAILS.includes(email);
};

export const getSessionUser = async () => {
  try {
    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);
    
    const account = new Account(client);
    const user = await account.get();
    return user;
  } catch (error) {
    return null;
  }
};

export const checkAdminAccess = async (): Promise<{ isAdmin: boolean; user: any }> => {
  try {
    const user = await getSessionUser();
    if (!user) {
      return { isAdmin: false, user: null };
    }
    
    const isAdmin = await isAdminUser(user.email);
    return { isAdmin, user };
  } catch (error) {
    return { isAdmin: false, user: null };
  }
};