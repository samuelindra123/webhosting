// src/lib/session-utils.ts
import { account } from './appwrite';

export const clearAllSessions = async (): Promise<boolean> => {
  try {
    // Get all sessions
    const sessions = await account.listSessions();
    
    // Delete all sessions
    for (const session of sessions.sessions) {
      try {
        await account.deleteSession(session.$id);
        console.log('Deleted session:', session.$id);
      } catch (error) {
        console.log('Failed to delete session:', session.$id, error);
      }
    }
    
    return true;
  } catch (error) {
    console.log('Error clearing sessions:', error);
    return false;
  }
};

export const getCurrentSession = async () => {
  try {
    const user = await account.get();
    return user;
  } catch (error) {
    return null;
  }
};

export const createSessionSafely = async (email: string, password: string) => {
  try {
    // First try to clear any existing sessions
    try {
      await account.deleteSession('current');
    } catch (e) {
      // No current session or error deleting, continue
    }
    
    // Create new session
    const session = await account.createEmailPasswordSession(email, password);
    return { success: true, session };
  } catch (error) {
    // If still getting session conflict, try clearing all sessions
    if (
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      typeof (error as { message?: string }).message === 'string' &&
      (error as { message: string }).message.includes('session is active')
    ) {
      try {
        await clearAllSessions();
        // Wait a bit for sessions to clear
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Try again
        const session = await account.createEmailPasswordSession(email, password);
        return { success: true, session };
      } catch (retryError) {
        return { success: false, error: retryError };
      }
    }
    
    return { success: false, error };
  }
};