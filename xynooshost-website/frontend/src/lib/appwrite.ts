// src/lib/appwrite.ts
import { Client, Account, Teams } from 'appwrite';

// Read from .env
// For client-side usage, NEXT_PUBLIC_* is required. We also check non-prefixed keys to support server-side usage if needed.
const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? process.env.APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? process.env.APPWRITE_PROJECT_ID;

if (!endpoint) {
    throw new Error(
        'Missing Appwrite endpoint. Please set NEXT_PUBLIC_APPWRITE_ENDPOINT (or APPWRITE_ENDPOINT) in your .env/.env.local.'
    );
}

if (!projectId) {
    throw new Error(
        'Missing Appwrite project ID. Please set NEXT_PUBLIC_APPWRITE_PROJECT_ID (or APPWRITE_PROJECT_ID) in your .env/.env.local.'
    );
}

const client = new Client().setEndpoint(endpoint).setProject(projectId);

export const account = new Account(client);
export const teams = new Teams(client);

export default client;